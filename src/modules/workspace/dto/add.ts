/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { z } from "zod";

export const addWorkspaceDto = z.object({
  name: z.string().min(2).max(25),
  description: z.string().max(200).optional(),
  iconKey: z.string(),
  emoji: z.string().min(1, "Wybierz emoji."),
  labelColor: z.string(),
  members: z.array(z.string()).default([]),
});

export type AddWorkspaceDto = z.infer<typeof addWorkspaceDto>;
