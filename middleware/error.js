module.exports = (err, req, res, next) => {
  console.error(err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    message: statusCode === 500 && process.env.NODE_ENV === "production" ? "Internal server error" : err.message
  });
};
