import bcrypt from "bcryptjs";
import { AuthRepository } from "./auth.repository";
import { HttpError } from "../../lib/http-error";
import type { LoginDTO, RegisterDTO } from "./auth.schema";
import { generateAccessToken } from "../../lib/jwt";

export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository
  ) {}

  async register(input: RegisterDTO) {
    const email = input.email.toLowerCase();

    const existingUser = await this.authRepository.findByEmail(email);

    if (existingUser) {
      throw new HttpError(409, "Email already registered");
    }

    const passwordHash = await bcrypt.hash(input.password,12);

    return this.authRepository.create({...input, email }, passwordHash)
  }

  async login(input: LoginDTO) {
    const email = input.email.toLowerCase();

    const user = await this.authRepository.findByEmail(email);

    if (!user) {
      throw new HttpError(401, "Invalid email or password");
    }

    const passwordMatches = await bcrypt.compare(
      input.password,
      user.passwordHash
    );

    if (!passwordMatches) {
      throw new HttpError(401, "Invalid email or password");
    }

    const accessToken = generateAccessToken({
      sub: user.id,
      role: user.role,
    });

    return {
      accessToken,
      tokenType: "Bearer",
      expiresIn: "15m",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}