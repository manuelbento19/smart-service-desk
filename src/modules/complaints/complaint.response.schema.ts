import { z } from "../../docs/zod";

const complaintSchema = z.object({
  id: z.uuid(),
  customerName: z.string(),
  phoneNumber: z.string(),
  subject: z.string(),
  description: z.string(),
  status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"]),
  version: z.number().int(),
  userId: z.uuid().nullable(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
}).openapi("Complaint");

export const complaintResponseSchema = z.object({
  data: complaintSchema,
}).openapi("ComplaintResponse");

export const complaintsListResponseSchema = z.object({
  data: z.array(complaintSchema),
  pagination: z.object({
    page: z.number().int(),
    limit: z.number().int(),
    total: z.number().int(),
    totalPages: z.number().int(),
  }),
}).openapi("ComplaintsListResponse");

export const complaintsCursorResponseSchema = z.object({
  data: z.array(complaintSchema),
  pagination: z.object({
    hasNextPage: z.boolean(),
    nextCursor: z.uuid().nullable(),
  }),
}).openapi("ComplaintsCursorResponse");
