const cors = require("cors");
const express = require("express")
const products = require("./products.json")
const app = express();
app.use(cors());
app.use(express.json())
const PORT =process.env.PORT || 5000;

const fs = require ("fs");

app.get("/",(req,res)=>{
    res.send("BroSis Clo Backend is running!");
});

app.get("/api/products",(req,res)=>{
    
    res.json(products);
})

app.post("/api/products",(req,res) =>{
    const newProduct = req.body;
    products.push(newProduct);

    fs.writeFileSync(
        "./products.json",
        JSON.stringify(products,null,2)
    );

    res.status(201).json({
        message: "Product added successfully!",
        product : newProduct
    })
})

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
    
})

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