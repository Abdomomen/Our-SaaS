class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = statusCode >= 400 && statusCode < 500 ? "fail" : "error";
    Error.captureStackTrace(this, this.constructor);
  }
}

function asyncWrapper(fn) {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
}

function globalError(err, req, res, next) {
  // Log full stack in dev, message only in prod
  if (process.env.NODE_ENV !== "production") {
    console.error(err.stack || err.message);
  } else {
    console.error(err.message);
  }

  // ── JWT errors ──────────────────────────────────────────────────────────────
  if (err.name === "TokenExpiredError") {
    return res
      .status(401)
      .json({ success: false, status: "fail", message: "Token has expired" });
  }
  if (err.name === "JsonWebTokenError") {
    return res
      .status(401)
      .json({ success: false, status: "fail", message: "Invalid token" });
  }

  // ── Mongoose errors ──────────────────────────────────────────────────────────
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      status: "fail",
      message: `Invalid ${err.path}: ${err.value}`,
    });
  }
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      status: "fail",
      message: messages.join(", "),
    });
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(409).json({
      success: false,
      status: "fail",
      message: `${field} already exists`,
    });
  }

  // ── Generic / AppError ───────────────────────────────────────────────────────
  const statusCode = err.statusCode || 500;
  const status =
    err.status || (statusCode >= 400 && statusCode < 500 ? "fail" : "error");

  res.status(statusCode).json({
    success: false,
    status,
    message: err.message || "Internal Server Error",
  });
}

export { AppError, asyncWrapper, globalError };
