import { ArticleStatus } from "../../generated/prisma/enums";
import { QueryParams } from "./common.types";

export interface ArticleQueryParams extends QueryParams {
  category?: string;
  status?: string;
}

export interface CreateArticleDto {
  title: string;
  content: string;
  excerpt?: string;
  thumbnail?: string;
  category: string;
  week: number;
  status?: ArticleStatus;
  authorName: string;
}

export interface UpdateArticleDto {
  title?: string;
  content?: string;
  excerpt?: string;
  thumbnail?: string;
  category?: string;
  week?: number;
  status?: ArticleStatus;
  authorName?: string;
}

export interface ArticleListResponse {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  thumbnail: string | null;
  category: string;
  status: ArticleStatus;
  author_name: string;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ArticleDetailResponse extends ArticleListResponse {
  content: string;
  week: number;
}

export interface ArticleCreateResponse {
  id: string;
  title: string;
  slug: string;
  status: ArticleStatus;
  created_at: string;
}
