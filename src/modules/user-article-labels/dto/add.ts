/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { z } from "zod";

export const createUserArticleLabelDto = z.object({
  articleId: z.string().min(2),
  labelId: z.string().min(2),
});

export type CreateUserArticleLabelDto = z.infer<
  typeof createUserArticleLabelDto
>;
