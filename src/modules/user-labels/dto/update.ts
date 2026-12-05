/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { z } from "zod";

export const updateUserLabelDto = z.object({
  name: z.string().trim().min(1).max(50).optional(),
  color: z.string().min(1).optional(),
});

export type UpdateUserLabelDto = z.infer<typeof updateUserLabelDto>;
