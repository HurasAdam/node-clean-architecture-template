/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { z } from "zod";

export const updateJstProjectServiceUrlDto = z.object({
  serviceUrl: z
    .string()
    .trim()
    .url("Podaj poprawny adres URL")
    .max(2048, "Adres URL może mieć maksymalnie 2048 znaków"),
});

export type UpdateJstProjectServiceUrlDto = z.infer<
  typeof updateJstProjectServiceUrlDto
>;
