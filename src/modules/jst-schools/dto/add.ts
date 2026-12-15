/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { z } from "zod";

export const addJstSchoolDto = z.object({
  jstProjectId: z.string().min(1),

  name: z.string().trim().min(2).max(255),
  address: z.string().trim().min(2).max(255),

  email: z.email({ error: "Podaj prawidłowy adres e-mail." }),

  phone: z.string().trim(),

  szId: z.string().trim(),
  libId: z.string().trim(),
});

export type AddJstSchoolDto = z.infer<typeof addJstSchoolDto>;
