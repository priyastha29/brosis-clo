const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("Product", productSchema);

// - mongoose.Schema() defines the structure of a product.
// - id stores a unique product ID.
// - name stores the product name.
// - price stores its price as a number.
// - category stores Clothing or Accessories.
// - image stores the image path.
// - module.exports makes the model available to server.js