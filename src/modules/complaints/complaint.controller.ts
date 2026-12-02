
import { Request, Response, NextFunction } from "express";
import {
  CreateComplaintDTO,
  CursorComplaintsQuery,
  ListComplaintsQuery,
  UpdateComplaintStatusDTO,
} from "./complaint.schema";
import { ComplaintsService } from "./complaint.service";

export class ComplaintsController {
  constructor(
    private readonly service: ComplaintsService
  ) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = req.body as CreateComplaintDTO;
      const complaint = await this.service.create(input, req.user!);

      res.status(201).json({ data: complaint });
    } catch (error) {
      next(error);
    }
  };

  findById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const complaint = await this.service.findById(
        String(req.params.id),
        req.user!
      );

      if (!complaint) {
        res.status(404).json({
          error: {
            message: "Complaint not found",
          },
        });
        return;
      }

      res.status(200).json({ data: complaint });
    } catch (error) {
      next(error);
    }
  };

  findMany = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const query = res.locals.validatedQuery as ListComplaintsQuery;
      const result = await this.service.findMany(query, req.user!);

      res.status(200).json({
        data: result.complaints,
        pagination: {
          page: result.page,
          limit: result.limit,
          total: result.total,
          totalPages: result.totalPages,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  findManyByCursor = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const query = res.locals.validatedQuery as CursorComplaintsQuery;
      const result = await this.service.findManyByCursor(query, req.user!);

      res.status(200).json({
        data: result.complaints,
        pagination: {
          hasNextPage: result.hasNextPage,
          nextCursor: result.nextCursor,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  updateStatus = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const input = req.body as UpdateComplaintStatusDTO;

      const complaint = await this.service.updateStatus(
        String(req.params.id),
        input
      );

      res.status(200).json({ data: complaint });
    } catch (error) {
      next(error);
    }
  };
}
