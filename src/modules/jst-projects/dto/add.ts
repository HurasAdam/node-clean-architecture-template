/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { z } from "zod";

export const addJstProjectDto = z.object({
  name: z.string().trim().min(2).max(255),
  description: z.string().min(2).max(355),
  serviceUrl: z
    .string()
    .trim()
    .pipe(z.url({ error: "Podaj prawidłowy adres URL." })),
});

export type AddJstProjectDto = z.infer<typeof addJstProjectDto>;
