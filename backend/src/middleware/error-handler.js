import { AppError } from "../utils/app-error.js";

export function notFoundHandler(req, res) {
  res.status(404).json({
    error: {
      code: "routeNotFound",
      message: `Route ${req.method} ${req.originalUrl} was not found.`,
    },
  });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({
      error: {
        code: "invalidJson",
        message: "Request body contains invalid JSON.",
      },
    });
  }

  if (error instanceof AppError) {
    return res.status(error.status).json({
      error: {
        code: error.code,
        message: error.message,
        ...(error.details ? { details: error.details } : {}),
      },
    });
  }

  console.error(error);
  return res.status(500).json({
    error: {
      code: "internalServerError",
      message: "An unexpected server error occurred.",
    },
  });
}
