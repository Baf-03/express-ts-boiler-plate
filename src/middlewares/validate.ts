import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { HttpError } from "../imports";

type ValidationTarget = "body" | "query" | "params";

export const validate = <T>(schema: z.ZodType<T>, target: ValidationTarget = "body") => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[target]);
    
    if (!result.success) {
      const messages = result.error.issues.map((issue) => {
        const field = issue.path.join(".");
        return field ? `${field}: ${issue.message}` : issue.message;
      });
      
      return next(HttpError.validationError(messages));
    }
    
    req[target] = result.data;
    next();
  };
};

export const validateBody = <T>(schema: z.ZodType<T>) => validate(schema, "body");
export const validateQuery = <T>(schema: z.ZodType<T>) => validate(schema, "query");
export const validateParams = <T>(schema: z.ZodType<T>) => validate(schema, "params");
