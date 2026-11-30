
import { Request, Response, NextFunction } from "express";
import { CreateComplaintDTO } from "./complaint.schema";
import { ComplaintsService } from "./complaint.service";

export class ComplaintsController {
  constructor(
    private readonly service: ComplaintsService
  ) {}

  create = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const input = req.body as CreateComplaintDTO;
      const complaint = await this.service.create(input);

      return res.status(201).json({
        data: complaint,
      });
    } catch (error) {
      next(error);
    }
  };
}
