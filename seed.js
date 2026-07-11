require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/connectDB");
const Category = require("./models/category.model");
const Product = require("./models/product.model");
const seed = async () => {
  await connectDB();
  try {
    await Product.deleteMany();
    await Category.deleteMany();
    const categories = await Category.insertMany([
      { name: "Electronics" },
      { name: "Clothes" },
      { name: "Books" },
    ]);
    const products = await Product.insertMany([
      { name: "Phone", price: 500, category: categories[0]._id },
      { name: "Laptop", price: 1000, category: categories[0]._id },
      { name: "Shirt", price: 50, category: categories[1]._id },
      { name: "Pants", price: 80, category: categories[1]._id },
      { name: "Book A", price: 20, category: categories[2]._id },
      { name: "Book B", price: 25, category: categories[2]._id },
    ]);

    console.log(`Seeded: ${products.length} products`);
  } finally {
    await mongoose.disconnect();
  }
};
seed();