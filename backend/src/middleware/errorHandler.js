import { isProduction } from "../config/environment.js";
import { ApiError } from "../utils/ApiError.js";

export function notFoundHandler(req, _res, next) {
  next(
    new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`, "NOT_FOUND")
  );
}

export function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500;
  const errorCode = err.errorCode || "INTERNAL_SERVER_ERROR";
  const message = err.isOperational
    ? err.message
    : isProduction
      ? "Something went wrong"
      : err.message || "Internal server error";

  if (!err.isOperational && !isProduction) {
    console.error(err);
  }

  const payload = {
    success: false,
    message,
    errorCode,
  };

  if (err.details) {
    payload.details = err.details;
  }

  return res.status(statusCode).json(payload);
}
