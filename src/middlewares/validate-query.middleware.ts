import { Request, Response, NextFunction } from "express";
import z from "zod";

export function validateQuery(schema: z.ZodType) {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const result = schema.safeParse(req.query);

    if (!result.success) {
      res.status(422).json({
        error: {
          message: "Validation failed",
          details: result.error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })),
        },
      });
      return;
    }

    res.locals.validatedQuery = result.data;

    next();
  };
}