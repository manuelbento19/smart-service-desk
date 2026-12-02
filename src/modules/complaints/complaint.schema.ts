
import { z } from "../../docs/zod";

export const createComplaintSchema = z.object({
  customerName: z.string().trim().min(2).max(120).openapi({
    description: "Customer's full name",
    example: "Manuel Bento",
  }),
  phoneNumber: z.string().trim().min(9).max(20).openapi({
    description: "Customer's phone number",
    example: "923456789",
  }),
  subject: z.string().trim().min(3).max(150).openapi({
    description: "Complaint subject",
    example: "Internet connection issues",
  }),
  description: z.string().trim().min(10).openapi({
    description: "Detailed description of the complaint",
    example: "I have been experiencing frequent internet disconnections.",
  }),
}).openapi("CreateComplaintRequest");

export type CreateComplaintDTO = z.infer<typeof createComplaintSchema>;

export const listComplaintsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1).openapi({
    description: "Page number",
    example: 1,
  }),
  limit: z.coerce.number().int().min(1).max(100).default(10).openapi({
    description: "Number of records per page",
    example: 10,
  }),
  status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"]).optional(),
  phoneNumber: z.string().trim().optional(),
  sort: z.enum(["asc", "desc"]).default("desc"),
}).openapi("ListComplaintsQuery");

export type ListComplaintsQuery = z.infer<typeof listComplaintsSchema>;

export const cursorComplaintsSchema = z.object({
  cursor: z.uuid().optional().openapi({
    description: "ID of the last complaint from the previous page",
  }),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"]).optional(),
}).openapi("CursorComplaintsQuery");

export type CursorComplaintsQuery = z.infer<typeof cursorComplaintsSchema>;

export const updateComplaintStatusSchema = z.object({
  status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"]).openapi({
    description: "New complaint status",
    example: "IN_PROGRESS",
  }),
  version: z.number().int().min(1).openapi({
    description: "Current complaint version, used for optimistic locking",
    example: 1,
  }),
}).openapi("UpdateComplaintStatusRequest");

export type UpdateComplaintStatusDTO = z.infer<typeof updateComplaintStatusSchema>;

export const complaintParamsSchema = z.object({
  id: z.uuid(),
});

export type ComplaintParams = z.infer<typeof complaintParamsSchema>;