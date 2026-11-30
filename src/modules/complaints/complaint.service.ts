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
    const result = await this.repository.updateStatus(id, input);

    if (result.count === 0) {
      const complaint = await this.repository.findById(id);

      if (!complaint) {
        throw new HttpError(404, "Complaint not found");
      }

      throw new HttpError(
        409,
        "Complaint was modified by another user. Please refresh and try again."
      );
    }

    return this.repository.findById(id);
  }
}