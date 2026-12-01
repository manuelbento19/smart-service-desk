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
  async login(req: Request, res: Response) {
    const result = await authService.login(req.body);

    return res.status(200).json({
      success: true,
      data: result,
    });
  }
}