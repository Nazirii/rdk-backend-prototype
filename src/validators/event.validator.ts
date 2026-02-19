import { z } from "zod";

const eventTypeEnum = z.enum(["mimbar_subuh", "samudra", "rpl"]);
const eventStatusEnum = z.enum(["upcoming", "ongoing", "completed", "cancelled"]);

export const createEventSchema = z.object({
  title: z.string().min(1, "Title wajib diisi").max(255),
  type: eventTypeEnum,
  speaker: z
    .object({
      name: z.string().min(1),
      role: z.string().optional(),
      photo: z.string().optional(),
    })
    .optional(),
  schedule: z.object({
    date: z.string().min(1, "Tanggal wajib diisi"),
    start_time: z.string().min(1, "Waktu mulai wajib diisi"),
    end_time: z.string().min(1, "Waktu selesai wajib diisi"),
  }),
  location: z
    .object({
      name: z.string().optional(),
      address: z.string().optional(),
      map_url: z.string().optional(),
    })
    .optional(),
  poster: z.string().optional(),
  description: z.string().optional(),
  status: eventStatusEnum.optional().default("upcoming"),
});

export const updateEventSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  type: eventTypeEnum.optional(),
  speaker: z
    .object({
      name: z.string().min(1),
      role: z.string().optional(),
      photo: z.string().optional(),
    })
    .optional(),
  schedule: z
    .object({
      date: z.string().min(1),
      start_time: z.string().min(1),
      end_time: z.string().min(1),
    })
    .optional(),
  location: z
    .object({
      name: z.string().optional(),
      address: z.string().optional(),
      map_url: z.string().optional(),
    })
    .optional(),
  poster: z.string().optional(),
  description: z.string().optional(),
  status: eventStatusEnum.optional(),
});
