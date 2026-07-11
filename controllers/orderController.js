const Order = require("../models/order.model");
const Cart = require("../models/cart.model");
const Product = require("../models/product.model");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
exports.checkout = asyncHandler(async (req, res, next) => {
  const cart = await Cart.findOne().populate("items.product");
  if (!cart || cart.items.length === 0) {
    return next(new AppError("Cart is empty", 400));
  }
  let total = 0;
  const items = cart.items.map((i) => {
    if (i.product.stock < i.quantity) {
      throw new AppError("Stock issue", 400);
    }
    total += i.price * i.quantity;
    return {
      product: i.product._id,
      name: i.product.name,
      price: i.price,
      quantity: i.quantity,
    };
  });
  const order = await Order.create({
    orderNumber: Date.now().toString(),
    items,
    totalPrice: total,
    shippingAddress: req.body.address,
  });
  for (let i of cart.items) {
    i.product.stock -= i.quantity;
    await i.product.save();
  }
  cart.items = [];
  cart.totalPrice = 0;
  await cart.save();
  res.status(201).json({
    status: "success",
    data: order,
  });
});
exports.getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find();
  res.status(200).json({
    status: "success",
    data: orders,
  });
});
exports.getOrderById = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    return next(new AppError("Order not found", 404));
  }
  res.status(200).json({
    status: "success",
    data: order,
  });
});
exports.updateOrderStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) {
    return next(new AppError("Order not found", 404));
  }
  order.status = status;
  await order.save();
  res.status(200).json({
    status: "success",
    data: order,
  });
});