import jwt from "jsonwebtoken";
import { env } from "../config/env";

export interface JwtPayload {
  sub: string;
  role: "CUSTOMER" | "AGENT";
}

export function generateAccessToken(payload: JwtPayload): string {
  return jwt.sign(
    {
      role: payload.role,
    },
    env.JWT_SECRET,
    {
      subject: payload.sub,
      expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
      algorithm: "HS256",
    }
  );
}