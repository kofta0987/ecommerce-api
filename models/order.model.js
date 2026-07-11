const mongoose = require("mongoose");
const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, unique: true },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId },
      name: String,
      price: Number,
      quantity: Number,
    }
  ],
  totalPrice: Number,
  status: {
    type: String,
    enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
    default: "pending",
  },
  shippingAddress: String,
}, { timestamps: true });
module.exports = mongoose.model("Order", orderSchema);