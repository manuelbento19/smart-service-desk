import type { Request, Response } from "express";
import { AuthRepository } from "./auth.repository";
import { AuthService } from "./auth.service";

const authService = new AuthService(new AuthRepository());

export class AuthController {
  async register(req: Request, res: Response) {
    const user = await authService.register(req.body);

    return res.status(201).json({
      success: true,
      data: user,
    });
  }
}