import { z } from "zod";

const mealTypeEnum = z.enum(["takjil", "sahur"]);
const mealStatusEnum = z.enum(["scheduled", "distributed", "cancelled"]);

const menuItemSchema = z.object({
  name: z.string().min(1, "Nama menu wajib diisi"),
  quantity: z.number().int().min(0),
  description: z.string().optional(),
});

export const createMealSchema = z.object({
  type: mealTypeEnum,
  date: z.string().min(1, "Tanggal wajib diisi"),
  week: z.number().int().min(1).max(4),
  menu: z.array(menuItemSchema).min(1, "Minimal 1 menu"),
  total_portions: z.number().int().min(1, "Total porsi wajib diisi"),
  distribution: z.object({
    location: z.string().min(1, "Lokasi distribusi wajib diisi"),
    start_time: z.string().min(1, "Waktu mulai wajib diisi"),
    end_time: z.string().min(1, "Waktu selesai wajib diisi"),
  }),
  status: mealStatusEnum.optional().default("scheduled"),
  notes: z.string().optional(),
});

export const updateMealSchema = z.object({
  type: mealTypeEnum.optional(),
  date: z.string().optional(),
  week: z.number().int().min(1).max(4).optional(),
  menu: z.array(menuItemSchema).min(1).optional(),
  total_portions: z.number().int().min(1).optional(),
  distribution: z
    .object({
      location: z.string().min(1),
      start_time: z.string().min(1),
      end_time: z.string().min(1),
    })
    .optional(),
  status: mealStatusEnum.optional(),
  notes: z.string().optional(),
});
