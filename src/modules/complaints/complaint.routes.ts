
import { Router } from "express";

import { ComplaintsRepository } from "./complaint.repository";
import { ComplaintsService } from "./complaint.service";
import { ComplaintsController } from "./complaint.controller";
import { complaintParamsSchema, createComplaintSchema, cursorComplaintsSchema, listComplaintsSchema, updateComplaintStatusSchema } from "./complaint.schema";
import { validateBody } from "../../middlewares/validate-body.middleware";
import { validateQuery } from "../../middlewares/validate-query.middleware";
import { requireRole } from "../../middlewares/auth.middleware";
import { validateParams } from "../../middlewares/validate-params.middleware";

const router = Router();

const repository = new ComplaintsRepository();
const service = new ComplaintsService(repository);
const controller = new ComplaintsController(service);

router.post(
  "/",
  validateBody(createComplaintSchema),
  controller.create
);

router.get(
  "/",
  validateQuery(listComplaintsSchema),
  controller.findMany
);

router.get(
  "/cursor",
  validateQuery(cursorComplaintsSchema),
  controller.findManyByCursor
);

router.get(
  "/:id",
  validateParams(complaintParamsSchema), 
  controller.findById
);

router.patch(
  "/:id/status",
  validateParams(complaintParamsSchema),
  requireRole("AGENT"),
  validateBody(updateComplaintStatusSchema),
  controller.updateStatus
);

export default router;
