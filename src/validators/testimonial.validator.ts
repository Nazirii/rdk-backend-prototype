import { z } from "zod";

export const createTestimonialSchema = z.object({
  name: z.string().min(1, "Name wajib diisi").max(255),
  title: z.string().min(1, "Title wajib diisi").max(255),
  photo: z.string().optional(),
  quote: z.string().min(1, "Quote wajib diisi"),
  order: z.number().int().min(0),
  isActive: z.boolean().optional().default(true),
});

export const updateTestimonialSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  title: z.string().min(1).max(255).optional(),
  photo: z.string().optional(),
  quote: z.string().min(1).optional(),
  order: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});
