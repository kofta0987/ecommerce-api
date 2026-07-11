const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product name is required"],
  },
  description: String,
  price: {
    type: Number,
    min: [0, "Price must be >= 0"],
    required: [true, "Price is required"],
  },
  stock: {
    type: Number,
    min: [0, "Stock must be >= 0"],
    default: 0,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: [true, "Category is required"],
  },
  images: [String],
  inStock: Boolean,
}, { timestamps: true });
module.exports = mongoose.model("Product", productSchema);