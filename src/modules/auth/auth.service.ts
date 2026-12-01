import bcrypt from "bcryptjs";
import { AuthRepository } from "./auth.repository";
import { HttpError } from "../../lib/http-error";
import type { RegisterDTO } from "./auth.schema";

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
}