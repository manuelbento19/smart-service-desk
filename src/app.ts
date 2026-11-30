import express from "express";
import complaintsRoutes from "./modules/complaints/complaint.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  return res.status(200).json({
    status: "ok",
    service: "smart-service-desk",
  });
});

app.use("/api/complaints", complaintsRoutes);

app.use(errorMiddleware);

export default app;
