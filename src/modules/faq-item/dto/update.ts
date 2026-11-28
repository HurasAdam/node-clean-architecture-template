/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { z } from "zod";

export const updateFaqItemDto = z.object({
  question: z.string().trim().min(1).max(500),
  answer: z.string().trim().min(1).max(10000),
});

export type UpdateFaqItemDto = z.infer<typeof updateFaqItemDto>;
