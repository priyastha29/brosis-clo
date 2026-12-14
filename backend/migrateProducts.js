require("dotenv").config({ path: __dirname + "/.env" });

const mongoose = require("mongoose");
const Product = require("./models/Product");
const products = require("./products.json");

async function migrateProducts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    await Product.insertMany(products);

    console.log("Products migrated successfully!");

    await mongoose.disconnect();
  } catch (error) {
    console.log("Migration error:", error);
    await mongoose.disconnect();
  }
}

migrateProducts();

// - Connects to MongoDB.
// - Reads all three products from products.json.
// - insertMany() inserts all three products into MongoDB.
// - Disconnects after migration.