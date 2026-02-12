import { z } from "zod";

const articleStatusEnum = z.enum(["draft", "published", "archived"]);

export const createArticleSchema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  content: z.string().min(1, "Content is required"),
  excerpt: z.string().max(500).optional(),
  thumbnail: z.string().url().optional().or(z.literal("")),
  category: z.string().min(1, "Category is required"),
  week: z.number().int().min(1).max(4),
  status: articleStatusEnum.optional().default("draft"),
  authorName: z.string().min(1, "Author name is required"),
});

export const updateArticleSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  content: z.string().min(1).optional(),
  excerpt: z.string().max(500).optional(),
  thumbnail: z.string().url().optional().or(z.literal("")),
  category: z.string().min(1).optional(),
  week: z.number().int().min(1).max(4).optional(),
  status: articleStatusEnum.optional(),
  authorName: z.string().min(1).optional(),
});

export const articleQuerySchema = z.object({
  page: z.string().optional().default("1"),
  limit: z.string().optional().default("10"),
  category: z.string().optional().default("all"),
  status: z.string().optional().default("all"),
  search: z.string().optional(),
});

export type CreateArticleInput = z.infer<typeof createArticleSchema>;
export type UpdateArticleInput = z.infer<typeof updateArticleSchema>;
export type ArticleQueryInput = z.infer<typeof articleQuerySchema>;
