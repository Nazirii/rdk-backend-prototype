import { Request, Response, NextFunction } from "express";
import { HttpException } from "../exceptions";

export const errorMiddleware = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (error instanceof HttpException) {
    return res.status(error.statusCode).json({
      message: error.message,
      errors: error.errors,
    });
  }

  console.error("Unhandled error:", error);
  return res.status(500).json({
    message: "Internal server error",
  });
};
