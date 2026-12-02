import { prisma } from "../../lib/prisma";
import {
  CreateComplaintDTO,
  CursorComplaintsQuery,
  ListComplaintsQuery,
  UpdateComplaintStatusDTO,
} from "./complaint.schema";

export class ComplaintsRepository {
  async create(data: CreateComplaintDTO, userId: string) {
    return prisma.complaint.create({
      data: {
        ...data,
        userId,
      },
    });
  }

  async findById(id: string, userId?: string) {
    return prisma.complaint.findFirst({
      where: {
        id,
        ...(userId && { userId }),
      },
    });
  }

  async findMany(query: ListComplaintsQuery, userId?: string) {
    const { page, limit, status, phoneNumber, sort } = query;

    const where = {
      ...(userId && { userId }),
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
        orderBy: [
          { createdAt: sort },
          { id: sort },
        ],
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

  async findManyByCursor(
    query: CursorComplaintsQuery,
    userId?: string
  ) {
    const { cursor, limit, status } = query;

    const complaints = await prisma.complaint.findMany({
      where: {
        ...(userId && { userId }),
        ...(status && { status }),
      },
      ...(cursor && {
        cursor: { id: cursor },
        skip: 1,
      }),
      take: limit + 1,
      orderBy: [
        { createdAt: "desc" },
        { id: "desc" },
      ],
    });

    const hasNextPage = complaints.length > limit;
    const data = complaints.slice(0, limit);

    return {
      complaints: data,
      hasNextPage,
      nextCursor: hasNextPage
        ? data[data.length - 1].id
        : null,
    };
  }

  async updateStatus(
    id: string,
    input: UpdateComplaintStatusDTO
  ) {
    return prisma.complaint.updateMany({
      where: {
        id,
        version: input.version,
      },
      data: {
        status: input.status,
        version: {
          increment: 1,
        },
      },
    });
  }
}
