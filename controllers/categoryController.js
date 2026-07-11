const Category = require("../models/category.model");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
exports.getAll = asyncHandler(async (req, res) => {
  const data = await Category.find();
  res.json({ status: "success", data });
});
exports.getOne = asyncHandler(async (req, res, next) => {
  const cat = await Category.findById(req.params.id);
  if (!cat) return next(new AppError("Category not found", 404));
  res.json({ status: "success", data: cat });
});
exports.create = asyncHandler(async (req, res) => {
  const cat = await Category.create(req.body);
  res.status(201).json({ status: "success", data: cat });
});
exports.update = asyncHandler(async (req, res, next) => {
  const cat = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!cat) return next(new AppError("Not found", 404));
  res.json({ status: "success", data: cat });
});
exports.remove = asyncHandler(async (req, res, next) => {
  const cat = await Category.findByIdAndDelete(req.params.id);
  if (!cat) return next(new AppError("Not found", 404));
  res.json({ status: "success", message: "Deleted" });
});