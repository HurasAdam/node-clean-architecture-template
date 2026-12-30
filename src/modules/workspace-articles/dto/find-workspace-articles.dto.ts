import { z } from "zod";

export const findWorkspaceArticlesDto = z.object({
  search: z.string().trim().max(100).optional(),
  folderId: z.string().optional(),
  label: z.enum(["important", "popular"]).optional(),
  sort: z.enum(["recent", "oldest", "alphabetical"]).default("recent"),
});

export type FindWorkspaceArticlesDto = z.infer<typeof findWorkspaceArticlesDto>;
