/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { z } from "zod";

export const createUserLabelDto = z.object({
  name: z.string().trim().min(1).max(50),
  color: z.string().min(1),
});

export type CreateUserLabelDto = z.infer<typeof createUserLabelDto>;
