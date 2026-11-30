import { ComplaintsRepository } from "./complaint.repository";
import { CreateComplaintDTO } from "./complaint.schema";

export class ComplaintsService {
  constructor(
    private readonly repository: ComplaintsRepository
  ) {}

  async create(input: CreateComplaintDTO) {
    return this.repository.create(input);
  }
}
