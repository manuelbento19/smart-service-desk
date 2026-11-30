import { z } from "zod";

export const createComplaintSchema = z.object({
  customerName: z.string().trim().min(2).max(120),

  phoneNumber: z.string().trim().min(9).max(20),

  subject: z.string().trim().min(3).max(150),

  description: z.string().trim().min(10),
});

export type CreateComplaintDTO = z.infer<typeof createComplaintSchema>;
