import { z } from "zod";

/** Regra do convite: a confirmação exige nome e sobrenome. */
export const rsvpSchema = z.object({
  fullName: z
    .string()
    .trim()
    .max(120)
    .refine((v) => v.split(/\s+/).filter((part) => part.length >= 2).length >= 2, {
      message: "Escreva seu nome e sobrenome",
    }),
  trap: z.string().max(200).optional(),
});
