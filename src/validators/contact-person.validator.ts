import { z } from "zod";

export const createContactPersonSchema = z.object({
  role: z.string().min(1, "Role wajib diisi").max(100),
  name: z.string().min(1, "Nama wajib diisi").max(100),
  phone: z.string().min(1, "Phone wajib diisi").max(20),
});

export const updateContactPersonSchema = z.object({
  role: z.string().min(1).max(100).optional(),
  name: z.string().min(1).max(100).optional(),
  phone: z.string().min(1).max(20).optional(),
});
