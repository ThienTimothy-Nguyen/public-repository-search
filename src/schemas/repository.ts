import { z } from 'zod';

export const RepoOwnerSchema = z.object({
  id: z.number(),
  login: z.string(), // name of the owner
  avatar_url: z.string(),
  type: z.string(),
  html_url: z.string(),
});

export const RepoSchema = z.object({
  id: z.number(),
  full_name: z.string(),
  description: z.string().nullable(),
  html_url: z.string(),
  owner: RepoOwnerSchema,
});

export const RepoSearchSchema = z.object({
  incomplete_results: z.boolean(),
  items: z.array(RepoSchema),
  total_count: z.number(),
});

export type RepoOwner = z.infer<typeof RepoOwnerSchema>;
export type Repo = z.infer<typeof RepoSchema>;
export type RepoSearch = z.infer<typeof RepoSearchSchema>;
