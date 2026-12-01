import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(120),

  email: z.string().trim().email().max(255),

  password: z.string().min(8).max(72),
});

export type RegisterDTO = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email().max(255),
  password: z.string().min(1).max(72),
});

export type LoginDTO = z.infer<typeof loginSchema>;