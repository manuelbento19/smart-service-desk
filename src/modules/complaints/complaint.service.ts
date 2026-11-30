import { ComplaintsRepository } from "./complaint.repository";
import { CreateComplaintDTO, CursorComplaintsQuery, ListComplaintsQuery } from "./complaint.schema";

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
}