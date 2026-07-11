const Cart = require("../models/cart.model");
const Product = require("../models/product.model");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
const getCart = async () => {
  let cart = await Cart.findOne();
  if (!cart) cart = await Cart.create({ items: [], totalPrice: 0 });
  return cart;
};
exports.addItem = asyncHandler(async (req, res, next) => {
  const { productId, quantity } = req.body;
  const product = await Product.findById(productId);
  if (!product) return next(new AppError("Product not found", 404));
  if (product.stock < quantity)
    return next(new AppError("Not enough stock", 400));
  const cart = await getCart();
  const item = cart.items.find(
    (i) => i.product.toString() === productId
  );
  if (item) {
    item.quantity += quantity;
  } else {
    cart.items.push({
      product: productId,
      quantity,
      price: product.price,
    });
  }
  cart.totalPrice = cart.items.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );
  await cart.save();
  res.json({ status: "success", data: cart });
});
exports.getCart = asyncHandler(async (req, res) => {
  const cart = await getCart();
  res.json({ status: "success", data: cart });
});
exports.updateItem = asyncHandler(async (req, res, next) => {
  const { itemId, quantity } = req.body;
  const cart = await getCart();
  const item = cart.items.find(
    (i) => i._id.toString() === itemId
  );
  if (!item)
    return next(new AppError("Item not found in cart", 404));
  item.quantity = quantity;
  cart.totalPrice = cart.items.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );
  await cart.save();
  res.json({ status: "success", data: cart });
});
exports.removeItem = asyncHandler(async (req, res, next) => {
  const { itemId } = req.params;
  const cart = await getCart();
  const exists = cart.items.some(
    (i) => i._id.toString() === itemId
  );
  if (!exists)
    return next(new AppError("Item not found in cart", 404));
  cart.items = cart.items.filter(
    (i) => i._id.toString() !== itemId
  );
  cart.totalPrice = cart.items.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );
  await cart.save();
  res.json({ status: "success", data: cart });
});
exports.clearCart = asyncHandler(async (req, res) => {
  const cart = await getCart();
  cart.items = [];
  cart.totalPrice = 0;
  await cart.save();
  res.json({ status: "success", data: cart });
});