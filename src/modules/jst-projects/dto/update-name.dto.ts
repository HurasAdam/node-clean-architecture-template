/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { z } from "zod";

export const updateJstProjectNameDto = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nazwa projektu jest wymagana")
    .max(255, "Nazwa projektu może mieć maksymalnie 255 znaków"),
});

export type UpdateJstProjectNameDto = z.infer<typeof updateJstProjectNameDto>;
