
import { Router } from "express";

import { ComplaintsRepository } from "./complaint.repository";
import { ComplaintsService } from "./complaint.service";
import { ComplaintsController } from "./complaint.controller";
import { createComplaintSchema } from "./complaint.schema";
import { validateBody } from "../../middlewares/validate-body.middleware";

const router = Router();

const repository = new ComplaintsRepository();
const service = new ComplaintsService(repository);
const controller = new ComplaintsController(service);

router.post(
  "/",
  validateBody(createComplaintSchema),
  controller.create
);

export default router;
