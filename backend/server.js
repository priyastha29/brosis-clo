require("dotenv").config({ path: __dirname + "/.env" });
// It loads the variables from your .env file so Node.js can access them through process.env.
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const express = require("express");
const verifyAdmin = require("./authMiddleware")
const mongoose = require("mongoose");
const Product = require("./models/Product");
const Order = require("./models/Order");
const crypto = require("crypto");

const app = express();
app.use(cors());
app.use(express.json());

function generateEsewaSignature(totalAmount, transactionUuid, productCode) {
  const message = `total_amount=${totalAmount},transaction_uuid=${transactionUuid},product_code=${productCode}`;

  return crypto
    .createHmac("sha256", process.env.ESEWA_SECRET_KEY)
    .update(message)
    .digest("base64");
}

function verifyEsewaResponse(responseData) {
  try {
    const allowedFields = [
      "transaction_code",
      "status",
      "total_amount",
      "transaction_uuid",
      "product_code",
      "signed_field_names"
    ];

    const fields = responseData.signed_field_names.split(",");

    // Check that all signed fields are expected
    if (
      fields.length === 0 ||
      fields.some((field) => !allowedFields.includes(field)) ||
      fields.some((field) => responseData[field] === undefined)
    ) {
      return false;
    }

    const message = fields
      .map((field) => `${field}=${responseData[field]}`)
      .join(",");

    const expectedSignature = crypto
      .createHmac("sha256", process.env.ESEWA_SECRET_KEY)
      .update(message)
      .digest("base64");

    const received = Buffer.from(responseData.signature || "");
    const expected = Buffer.from(expectedSignature);

    return (
      received.length === expected.length &&
      crypto.timingSafeEqual(received, expected)
    );

  } catch (error) {
    return false;
  }
}

async function checkEsewaTransaction(order) {
  const params = new URLSearchParams({
    product_code: process.env.ESEWA_PRODUCT_CODE,
    total_amount: String(order.totalAmount),
    transaction_uuid: order.transactionUuid
  });

  const response = await fetch(
    `https://rc.esewa.com.np/api/epay/transaction/status/?${params}`
  );

  if (!response.ok) {
    throw new Error("Could not verify payment with eSewa.");
  }

  const result = await response.json();

  return (
    result.status === "COMPLETE" &&
    result.transaction_uuid === order.transactionUuid &&
    result.product_code === process.env.ESEWA_PRODUCT_CODE &&
    Number(result.total_amount) === order.totalAmount
  );
}



// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });

const PORT = process.env.PORT || 5000;

// HOME ROUTE
app.get("/", (req, res) => {
  res.send("BroSis Clo Backend is running!");
});

// GET API - READ PRODUCTS
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch products"
    });
  }
});

// POST API - ADD PRODUCT
app.post("/api/products", verifyAdmin, async (req, res) => {
  try {
    
    const newProduct = await Product.create({
      id: Date.now(),
      ...req.body
    });

    res.status(201).json({
      message: "Product added successfully!",
      product: newProduct
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add product"
    });
  }
});

// PUT API - UPDATE PRODUCT PRICE
app.put("/api/products/:id", verifyAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id);

    const updatedProduct = await Product.findOneAndUpdate(
      { id: id },
      { price: req.body.price },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json({
      message: "Product updated successfully!",
      product: updatedProduct
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update product"
    });
  }
});

// DELETE API - REMOVE PRODUCT
app.delete("/api/products/:id", verifyAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id);

    const deletedProduct = await Product.findOneAndDelete({ id: id });

    if (!deletedProduct) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json({
      message: "Product deleted successfully!",
      product: deletedProduct
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete product"
    });
  }
});

// ADMIN LOGIN
app.post("/api/admin/login",async(req,res) =>{
    const{ email, password } = req.body;

    if(!email  || !password){
        return res.status(400).json({
            message: "Email and password are required"
        });
    }

if (email !== process.env.ADMIN_EMAIL){
    return res.status(401).json({
        message: "Invalid email or password"
    });
}
const isValid = await bcrypt.compare(
    password,
    process.env.ADMIN_PASSWORD_HASH
);

if(!isValid){
    return res.status(401).json({
        message :"Invalid email or password"
    });
}
const token = jwt.sign(
    {email},
    process.env.JWT_SECRET,
{expiresIn: "1h"}
);
 res.json({
    message: "Login successful",
    token
  });
  });

//   1. Receives the admin's email and password.
// 2. Checks whether the email matches.
// 3. Uses bcrypt.compare() to verify the password.
// 4. Creates a JWT token if the credentials are correct.
// 5. Returns the token to the frontend.

// PLACE ORDER
app.post("/api/orders", async (req, res) => {
  try {
    const { customer, items, paymentMethod } = req.body;

    // Validate customer details
    if (
      !customer?.name ||
      !customer?.email ||
      !customer?.phone ||
      !customer?.address ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        message: "Please provide valid order details."
      });
    }

    // Validate payment method
    if (!["COD", "eSewa"].includes(paymentMethod)) {
      return res.status(400).json({
        message: "Invalid payment method."
      });
    }

    let totalAmount = 0;
    const verifiedItems = [];

    // Get actual product prices from MongoDB
    for (const item of items) {
      const product = await Product.findOne({
        id: Number(item.productId)
      });

      if (!product) {
        return res.status(404).json({
          message: `Product ${item.productId} not found.`
        });
      }

      const quantity = Number(item.quantity);

      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          message: "Invalid product quantity."
        });
      }

      totalAmount += product.price * quantity;

      verifiedItems.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.image
      });
    }

    // Save verified order
    const transactionUuid = crypto.randomUUID();
    const newOrder = await Order.create({
      customer,
      items: verifiedItems,
      totalAmount,
      transactionUuid,
      paymentMethod,
      paymentStatus: "Pending",
      orderStatus: "Placed"
    });
 if (paymentMethod === "eSewa") {
  const paymentData = {
    amount: totalAmount,
    tax_amount: 0,
    total_amount: totalAmount,
    transaction_uuid: transactionUuid,
    product_code: process.env.ESEWA_PRODUCT_CODE,
    product_service_charge: 0,
    product_delivery_charge: 0,
    success_url: `${process.env.CLIENT_URL}/payment-success`,
    failure_url: `${process.env.CLIENT_URL}/payment-failure`,
    signed_field_names: "total_amount,transaction_uuid,product_code",
    signature: generateEsewaSignature(
      totalAmount,
      transactionUuid,
      process.env.ESEWA_PRODUCT_CODE
    )
  };

  return res.status(201).json({
    message: "Order created successfully!",
    order: newOrder,
    paymentUrl: process.env.ESEWA_GATEWAY_URL,
    paymentData
  });
}
// VERIFY ESEWA PAYMENT
app.post("/api/orders/verify-esewa", async (req, res) => {
  try {
    const { data } = req.body;

    if (!data || typeof data !== "string") {
      return res.status(400).json({
        message: "Payment response is missing."
      });
    }

    // Decode eSewa's Base64 response
    const decodedData = Buffer.from(data, "base64").toString("utf8");
    const paymentResponse = JSON.parse(decodedData);

    // Verify eSewa's response signature
    if (!verifyEsewaResponse(paymentResponse)) {
      return res.status(400).json({
        message: "Invalid payment response."
      });
    }

    // Find the matching order
    const order = await Order.findOne({
      transactionUuid: paymentResponse.transaction_uuid
    });

    if (!order || order.paymentMethod !== "eSewa") {
      return res.status(404).json({
        message: "Order not found."
      });
    }

    // Verify the amount and product code
    const responseAmount = Number(
      String(paymentResponse.total_amount).replace(/,/g, "")
    );

    if (
      responseAmount !== order.totalAmount ||
      paymentResponse.product_code !== process.env.ESEWA_PRODUCT_CODE ||
      paymentResponse.status !== "COMPLETE"
    ) {
      return res.status(400).json({
        message: "Payment details do not match."
      });
    }

    // Check the transaction directly with eSewa
    const isPaymentValid = await checkEsewaTransaction(order);

    if (!isPaymentValid) {
      return res.status(400).json({
        message: "Payment could not be verified."
      });
    }

    // Mark the order as paid
    if (order.paymentStatus !== "Paid") {
      order.paymentStatus = "Paid";
      await order.save();
    }

    res.json({
      message: "Payment verified successfully!",
      order
    });

  } catch (error) {
    console.error("eSewa verification error:", error);

    res.status(500).json({
      message: "Failed to verify payment."
    });
  }
});

res.status(201).json({
  message: "Order placed successfully!",
  order: newOrder
});
   
  } catch (error) {
    console.error("Order error:", error);

    res.status(500).json({
      message: "Failed to create order."
    });
  }
});


// - app.post() receives a new order from the frontend.
// - Order.create() saves it in MongoDB.
// - 201 means the order was successfully created.
// - req.body contains the customer and order information.

// START SERVER
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


// require("express") imports Express.
// express() creates our application.
// app.get() creates a GET route.
// req represents the incoming request.
// res sends a response.
// app.listen() starts the server on port 5000.


// app.post() creates an API route that accepts POST requests.
// req.body contains the product data sent by React.
// products.push() adds the new product to the array in memory.
// res.status(201) means a new resource was created successfully.
// res.json() sends a response back.


// fs.writeFileSync() writes data into a file.
// JSON.stringify() converts JavaScript data into JSON text.
// null, 2 formats the JSON neatly with indentation.
// products.json stores the updated product list.

//  app.put() creates a PUT request route.
//  /api/products/ identifies our products endpoint.
//  :id is a dynamic parameter representing the product ID.

//  req.params.id gets the ID from the URL.
//  Number() converts it into a number.

// What does .find() do?
// It searches the products array and returns the first product that matches the condition.

// - !product means the product doesn't exist.
// - 404 means Not Found.
// - return stops the function so it doesn't continue updating a missing product.

// - req.body receives the updated information sent by the client.
// - updatedData.price gets the new price.
// - product.price replaces the existing product price.

// - app.delete() creates a DELETE API route.
// - /api/products/:id identifies which product to delete.
// req.params.id will give us the product ID.

// Why use .findIndex() instead of .find()?
// - .find() returns the matching product.
// - .findIndex() returns its position in the array.

// What does .splice() do?

// It removes items from an array.
// It takes two arguments:
// products.splice(productIndex, 1);
// - productIndex → where to start removing.
// - 1 → how many items to remove.

// - bcrypt gives us password hashing and comparison functions.
// // - jwt gives us functions to create and verify login tokens.


// - app.post() receives a new order from the frontend.
// - Order.create() saves it in MongoDB.
// - 201 means the order was successfully created.
// - req.body contains the customer and order information.



// require("express") imports Express.
// express() creates our application.
// app.get() creates a GET route.
// req represents the incoming request.
// res sends a response.
// app.listen() starts the server on port 5000.


// app.post() creates an API route that accepts POST requests.
// req.body contains the product data sent by React.
// products.push() adds the new product to the array in memory.
// res.status(201) means a new resource was created successfully.
// res.json() sends a response back.


// fs.writeFileSync() writes data into a file.
// JSON.stringify() converts JavaScript data into JSON text.
// null, 2 formats the JSON neatly with indentation.
// products.json stores the updated product list.

//  app.put() creates a PUT request route.
//  /api/products/ identifies our products endpoint.
//  :id is a dynamic parameter representing the product ID.

//  req.params.id gets the ID from the URL.
//  Number() converts it into a number.

// What does .find() do?
// It searches the products array and returns the first product that matches the condition.

// - !product means the product doesn't exist.
// - 404 means Not Found.
// - return stops the function so it doesn't continue updating a missing product.

// - req.body receives the updated information sent by the client.
// - updatedData.price gets the new price.
// - product.price replaces the existing product price.

// - app.delete() creates a DELETE API route.
// - /api/products/:id identifies which product to delete.
// req.params.id will give us the product ID.

// Why use .findIndex() instead of .find()?
// - .find() returns the matching product.
// - .findIndex() returns its position in the array.

// What does .splice() do?

// It removes items from an array.
// It takes two arguments:
// products.splice(productIndex, 1);
// - productIndex → where to start removing.
// - 1 → how many items to remove.

// - bcrypt gives us password hashing and comparison functions.
// // - jwt gives us functions to create and verify login tokens.