
import { prisma } from "../../lib/prisma";
import { CreateComplaintDTO } from "./complaint.schema";

export class ComplaintsRepository {
  async create(data: CreateComplaintDTO) {
    return prisma.complaint.create({
      data,
    });
  }
}
