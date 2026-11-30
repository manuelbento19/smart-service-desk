import { z } from "zod";

export const createComplaintSchema = z.object({
  customerName: z.string().trim().min(2).max(120),

  phoneNumber: z.string().trim().min(9).max(20),

  subject: z.string().trim().min(3).max(150),

  description: z.string().trim().min(10),
});

export type CreateComplaintDTO = z.infer<typeof createComplaintSchema>;

export const listComplaintsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  status: z.enum([
    "OPEN",
    "IN_PROGRESS",
    "RESOLVED",
    "CLOSED",
  ]).optional(),
  phoneNumber: z.string().trim().optional(),
  sort: z.enum(["asc", "desc"]).default("desc"),
});

export type ListComplaintsQuery = z.infer<typeof listComplaintsSchema>;

export const cursorComplaintsSchema = z.object({
  cursor: z.uuid().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  status: z.enum([
    "OPEN",
    "IN_PROGRESS",
    "RESOLVED",
    "CLOSED",
  ]).optional(),
});

export type CursorComplaintsQuery = z.infer<
  typeof cursorComplaintsSchema
>;

export const updateComplaintStatusSchema = z.object({
  status: z.enum([
    "OPEN",
    "IN_PROGRESS",
    "RESOLVED",
    "CLOSED",
  ]),
  version: z.number().int().min(1),
});

export type UpdateComplaintStatusDTO = z.infer<typeof updateComplaintStatusSchema>;