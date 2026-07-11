module.exports = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message;
  if (err.name === "ValidationError") {
    statusCode = 400;
  }
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID";
  }
  if (err.code === 11000) {
    statusCode = 409;
    message = "Duplicate key error";
  }
  res.status(statusCode).json({
    status: "error",
    message,
  });
};