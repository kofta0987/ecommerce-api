const Product = require("../models/product.model");
const Category = require("../models/category.model");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
exports.getAll = asyncHandler(async (req, res) => {
  let filter = {};
  if (req.query.category) filter.category = req.query.category;
  if (req.query.inStock === "true") filter.stock = { $gt: 0 };
  if (req.query.minPrice || req.query.maxPrice) {
    filter.price = {};
    if (req.query.minPrice) filter.price.$gte = req.query.minPrice;
    if (req.query.maxPrice) filter.price.$lte = req.query.maxPrice;
  }
  if (req.query.search) {
    filter.$or = [
      { name: { $regex: req.query.search, $options: "i" } },
      { description: { $regex: req.query.search, $options: "i" } },
    ];
  }
  const products = await Product.find(filter);
  res.json({ status: "success", data: products });
});
exports.getOne = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id)
    .populate("category", "name description");
  if (!product) return next(new AppError("Product not found", 404));
  res.json({ status: "success", data: product });
});
exports.create = asyncHandler(async (req, res, next) => {
  const category = await Category.findById(req.body.category);
  if (!category) return next(new AppError("Category not found", 404));
  const product = await Product.create(req.body);
  res.status(201).json({ status: "success", data: product });
});
exports.update = asyncHandler(async (req, res, next) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return next(new AppError("Product not found", 404));

  res.json({ status: "success", data: product });
});
exports.remove = asyncHandler(async (req, res, next) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return next(new AppError("Product not found", 404));
  res.json({ status: "success", message: "Deleted" });
});