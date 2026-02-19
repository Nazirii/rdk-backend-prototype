import { z } from "zod";

export const updateDonationConfigSchema = z.object({
  money_donation: z
    .object({
      qris: z
        .object({
          label: z.string().optional(),
          image: z.string().optional(),
          description: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  logistic_donation: z
    .object({
      drop_point: z
        .object({
          name: z.string().min(1),
          address: z.string().min(1),
          latitude: z.number(),
          longitude: z.number(),
        })
        .optional(),
      needed_items: z.array(z.string()).optional(),
      instructions: z.array(z.string()).optional(),
    })
    .optional(),
  contact_persons: z
    .array(
      z.object({
        role: z.string().min(1),
        name: z.string().min(1),
        phone: z.string().min(1),
      })
    )
    .optional(),
});
