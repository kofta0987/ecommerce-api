const mongoose = require("mongoose");
const cartSchema = new mongoose.Schema({
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      quantity: Number,
      price: Number,
    }
  ],
  totalPrice: Number,
}, { timestamps: true });
module.exports = mongoose.model("Cart", cartSchema);