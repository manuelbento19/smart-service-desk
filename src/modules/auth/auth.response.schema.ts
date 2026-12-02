
import { z } from "../../docs/zod";

const userSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.email(),
  role: z.enum(["CUSTOMER", "AGENT"]),
});

export const registerResponseSchema = z.object({
  success: z.literal(true),
  data: userSchema.extend({
    createdAt: z.iso.datetime(),
  }),
}).openapi("RegisterResponse");

export const loginResponseSchema = z.object({
  success: z.literal(true),
  data: z.object({
    accessToken: z.string(),
    tokenType: z.literal("Bearer"),
    expiresIn: z.string().openapi({
      example: "15m",
    }),
    user: userSchema,
  }),
}).openapi("LoginResponse");

export const apiErrorSchema = z.object({
  success: z.literal(false),
  message: z.string(),
}).openapi("ApiError");

export const validationErrorSchema = z.object({
  error: z.object({
    message: z.string(),
    details: z.array(
      z.object({
        field: z.string(),
        message: z.string(),
      })
    ),
  }),
}).openapi("ValidationError");
