import { Router } from "express";
import { AuthController } from "./auth.controller";
import { loginSchema, registerSchema } from "./auth.schema";
import { validateBody } from "../../middlewares/validate-body.middleware";

const router = Router();
const authController = new AuthController();

router.post(
  "/register",
  validateBody(registerSchema),
  authController.register.bind(authController)
);

router.post(
  "/login",
  validateBody(loginSchema),
  authController.login.bind(authController)
);

export default router;