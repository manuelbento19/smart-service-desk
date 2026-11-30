import { ComplaintStatus } from "../../../generated/prisma/enums";
import { HttpError } from "../../lib/http-error";
import { ComplaintsRepository } from "./complaint.repository";
import { CreateComplaintDTO, CursorComplaintsQuery, ListComplaintsQuery, UpdateComplaintStatusDTO } from "./complaint.schema";

export class ComplaintsService {
  constructor(
    private readonly repository: ComplaintsRepository
  ) {}

  async create(input: CreateComplaintDTO) {
    return this.repository.create(input);
  }

  async findById(id: string) {
    return this.repository.findById(id);
  }

  async findMany(query: ListComplaintsQuery) {
    return this.repository.findMany(query);
  }

  async findManyByCursor(query: CursorComplaintsQuery) {
    return this.repository.findManyByCursor(query);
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

const allowedTransitions: Record<ComplaintStatus,ComplaintStatus[]> = {
  OPEN: ["IN_PROGRESS", "CLOSED"],
  IN_PROGRESS: ["RESOLVED", "CLOSED"],
  RESOLVED: ["IN_PROGRESS", "CLOSED"],
  CLOSED: [],
};