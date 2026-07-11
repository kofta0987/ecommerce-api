require("dotenv").config();
const express = require("express");
const mongoSanitize = require("express-mongo-sanitize");
const connectDB = require("./config/connectDB");
const errorHandler = require("./middleware/errorHandler");
const app = express();
app.get('/', (req, res) => {
  res.send('server is working');
});
app.use(express.json());
connectDB();
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use((req, res) => {
  res.status(404).json({ status: "fail", message: "Not Found" });
});
app.use(errorHandler);
app.listen(process.env.PORT, () => {
  console.log("Server running");
});