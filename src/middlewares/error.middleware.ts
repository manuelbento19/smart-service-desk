import { Request,  Response, NextFunction } from "express";
import { HttpError } from "../lib/http-error";

export function errorMiddleware(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof HttpError) {
  res.status(error.statusCode).json({
    error: {
      message: error.message,
    },
  });
  return;
}

  console.error(error);

  return res.status(500).json({
    error: {
      message: "Internal server error",
    },
  });
}
