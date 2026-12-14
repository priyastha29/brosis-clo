const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  customer: {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true
    },
    address: {
      type: String,
      required: true
    }
  },

  items: [
    {
      productId: {
        type: Number,
        required: true
      },
      name: String,
      price: Number,
      quantity: Number,
      image: String
    }
  ],

  totalAmount: {
    type: Number,
    required: true
  },
  transactionUuid: {
  type: String,
  default: null
},

  paymentMethod: {
    type: String,
    enum: ["COD", "eSewa", "Khalti", "Card"],
    required: true
  },

  paymentStatus: {
    type: String,
    enum: ["Pending", "Paid", "Failed"],
    default: "Pending"
  },

  orderStatus: {
    type: String,
    enum: ["Placed", "Processing", "Shipped", "Out for Delivery", "Delivered", "Cancelled"],
    default: "Placed"
  }

}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);

// - customer: stores the buyer's details.
// - items: stores the products and quantities purchased.
// - totalAmount: stores the order total.
// - paymentMethod: records how the customer wants to pay.
// - paymentStatus: tracks whether payment is completed.
// - orderStatus: tracks delivery progress.
// - timestamps: automatically records when an order was created and updated.