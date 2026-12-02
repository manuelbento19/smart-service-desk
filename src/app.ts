import express from "express";
import complaintsRoutes from "./modules/complaints/complaint.routes";
import { errorMiddleware } from "./middlewares/error.middleware";
import { apiRateLimiter } from "./middlewares/rate-limit.middleware";
import authRoutes from "./modules/auth/auth.routes";

import helmet from "helmet";
import { authenticate } from "./middlewares/auth.middleware";

const app = express();

app.use(helmet());
app.use(express.json());
app.use(apiRateLimiter);

app.get("/health", (req, res) => {
  return res.status(200).json({
    status: "ok",
    service: "smart-service-desk",
  });
});

app.use("/api/complaints", complaintsRoutes);

app.use("/api/auth", authRoutes);

app.use(
  "/api/complaints",
  authenticate,
  complaintsRoutes
);
app.use(errorMiddleware);

export default app;
