
import { z } from "../../docs/zod";

export const registerSchema = z.object({
  name: z.string()
    .trim()
    .min(2)
    .max(120)
    .openapi({
      description: "Customer's full name",
      example: "Manuel Bento",
    }),

  email: z.email()
    .max(255)
    .openapi({
      description: "Customer's email address",
      example: "manuel@example.com",
    }),

  password: z.string()
    .min(8)
    .max(72)
    .openapi({
      description: "Account password",
      example: "StrongPassword123",
    }),
}).openapi("RegisterRequest");

export type RegisterDTO = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.email()
    .max(255)
    .openapi({
      description: "Registered email address",
      example: "manuel@example.com",
    }),

  password: z.string()
    .min(1)
    .max(72)
    .openapi({
      description: "Account password",
      example: "StrongPassword123",
    }),
}).openapi("LoginRequest");

export type LoginDTO = z.infer<typeof loginSchema>;
