import { z } from "zod";

export const createGallerySchema = z.object({
  title: z.string().min(1, "Title wajib diisi").max(255),
  caption: z.string().max(500).optional(),
  image: z.string().min(1, "Image wajib diisi"),
  thumbnail: z.string().optional(),
  category: z.string().min(1, "Category wajib diisi"),
  takenAt: z.string().optional(),
  week: z.number().int().min(1).max(4),
});

export const updateGallerySchema = z.object({
  title: z.string().min(1).max(255).optional(),
  caption: z.string().max(500).optional(),
  image: z.string().min(1).optional(),
  thumbnail: z.string().optional(),
  category: z.string().min(1).optional(),
  takenAt: z.string().optional(),
  week: z.number().int().min(1).max(4).optional(),
});
