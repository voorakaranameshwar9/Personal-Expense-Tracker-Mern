export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({
      message: error.message,
      errors: error.errors
        ? Object.fromEntries(
            Object.entries(error.errors).map(([field, detail]) => [field, detail.message])
          )
        : undefined,
    });
  }

  const statusCode = error.statusCode || 500;
  if (statusCode >= 500) {
    console.error(error);
  }
  res.status(statusCode).json({
    message: statusCode === 500 ? "Internal server error" : error.message,
  });
}
