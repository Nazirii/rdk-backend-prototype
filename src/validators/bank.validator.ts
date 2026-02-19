import { z } from "zod";

export const createBankSchema = z.object({
  bankName: z.string().min(1, "Nama bank wajib diisi").max(100),
  accountNumber: z.string().min(1, "Nomor rekening wajib diisi").max(50),
  accountName: z.string().min(1, "Nama akun wajib diisi").max(100),
  logo: z.string().optional(),
  isActive: z.boolean().optional().default(true),
});

export const updateBankSchema = z.object({
  bankName: z.string().min(1).max(100).optional(),
  accountNumber: z.string().min(1).max(50).optional(),
  accountName: z.string().min(1).max(100).optional(),
  logo: z.string().optional(),
  isActive: z.boolean().optional(),
});
