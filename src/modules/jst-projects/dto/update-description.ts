/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { z } from "zod";

export const updateJstProjectDescriptionDto = z.object({
  description: z
    .string()
    .trim()
    .min(3, "Opis projektu jest wymagany")
    .max(400, "Opis projektu może mieć maksymalnie 400 znaków"),
});

export type UpdateJstProjectDescriptionDto = z.infer<
  typeof updateJstProjectDescriptionDto
>;
