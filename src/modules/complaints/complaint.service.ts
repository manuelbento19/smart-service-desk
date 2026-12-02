
import { ComplaintStatus } from "../../../generated/prisma/enums";
import { HttpError } from "../../lib/http-error";
import type { UserRole } from "../../middlewares/auth.middleware";
import { ComplaintsRepository } from "./complaint.repository";
import {
  CreateComplaintDTO,
  CursorComplaintsQuery,
  ListComplaintsQuery,
  UpdateComplaintStatusDTO,
} from "./complaint.schema";

interface AuthenticatedUser {
  id: string;
  role: UserRole;
}

export class ComplaintsService {
  constructor(
    private readonly repository: ComplaintsRepository
  ) {}

  async create(input: CreateComplaintDTO, user: AuthenticatedUser) {
    return this.repository.create(input, user.id);
  }

  async findById(id: string, user: AuthenticatedUser) {
    const userId = user.role === "CUSTOMER" ? user.id : undefined;

    return this.repository.findById(id, userId);
  }

  async findMany(query: ListComplaintsQuery, user: AuthenticatedUser) {
    const userId = user.role === "CUSTOMER" ? user.id : undefined;

    return this.repository.findMany(query, userId);
  }

  async findManyByCursor(
    query: CursorComplaintsQuery,
    user: AuthenticatedUser
  ) {
    const userId = user.role === "CUSTOMER" ? user.id : undefined;

    return this.repository.findManyByCursor(query, userId);
  }

  async updateStatus(id: string, input: UpdateComplaintStatusDTO) {
    const current = await this.repository.findById(id);

    if (!current) {
      throw new HttpError(404, "Complaint not found");
    }

    if (current.version !== input.version) {
      throw new HttpError(
        409,
        "Complaint was modified by another user"
      );
    }

    const allowed = allowedTransitions[current.status];

    if (!allowed.includes(input.status)) {
      throw new HttpError(
        422,
        `Transition from ${current.status} to ${input.status} is not allowed`
      );
    }

    const result = await this.repository.updateStatus(id, input);

    if (result.count === 0) {
      throw new HttpError(
        409,
        "Complaint was modified by another user"
      );
    }

    return this.repository.findById(id);
  }
}

const allowedTransitions: Record<ComplaintStatus, ComplaintStatus[]> = {
  OPEN: ["IN_PROGRESS", "CLOSED"],
  IN_PROGRESS: ["RESOLVED", "CLOSED"],
  RESOLVED: ["IN_PROGRESS", "CLOSED"],
  CLOSED: [],
};
