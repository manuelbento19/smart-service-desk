
import { prisma } from "../../lib/prisma";
import { CreateComplaintDTO, ListComplaintsQuery } from "./complaint.schema";

export class ComplaintsRepository {
  async create(data: CreateComplaintDTO) {
    return prisma.complaint.create({ data });
  }

  async findById(id: string) {
    return prisma.complaint.findUnique({
      where: { id },
    });
  }

  async findMany(query: ListComplaintsQuery) {
    const { page, limit, status, phoneNumber, sort } = query;

    const where = {
      ...(status && { status }),
      ...(phoneNumber && {
        phoneNumber: {
          contains: phoneNumber,
        },
      }),
    };

    const [complaints, total] = await prisma.$transaction([
      prisma.complaint.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: {
          createdAt: sort,
        },
      }),
      prisma.complaint.count({ where }),
    ]);

    return {
      complaints,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}
