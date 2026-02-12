import { articleRepository, ArticleFilters } from "../repositories/article.repository";
import {
  CreateArticleDto,
  UpdateArticleDto,
  ArticleListResponse,
  ArticleDetailResponse,
  ArticleCreateResponse,
  ArticleQueryParams,
} from "../types/article.types";
import { ArticleStatus } from "../../generated/prisma/enums";
import { NotFoundException, HttpException } from "../exceptions";
import { generateId, slugify, getSkipTake, getPaginationMeta, formatDateOnly } from "../utils";
import { PaginationMeta } from "../utils/response";

type ArticleData = {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  thumbnail: string | null;
  category: string;
  week: number;
  status: ArticleStatus;
  authorName: string;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export class ArticleService {
  private toListResponse(article: ArticleData): ArticleListResponse {
    return {
      id: article.id,
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt,
      thumbnail: article.thumbnail,
      category: article.category,
      status: article.status,
      author_name: article.authorName,
      published_at: article.publishedAt ? formatDateOnly(article.publishedAt) : null,
      created_at: article.createdAt.toISOString(),
      updated_at: article.updatedAt.toISOString(),
    };
  }

  private toDetailResponse(article: ArticleData): ArticleDetailResponse {
    return {
      ...this.toListResponse(article),
      content: article.content,
      week: article.week,
    };
  }

  async findAll(
    page: number,
    limit: number,
    params: ArticleQueryParams
  ): Promise<{ data: ArticleListResponse[]; pagination: PaginationMeta }> {
    const { skip, take } = getSkipTake(page, limit);

    const filters: ArticleFilters = {
      category: params.category,
      search: params.search,
    };

    if (params.status && params.status !== "all") {
      filters.status = params.status as ArticleStatus;
    }

    const [articles, total] = await Promise.all([
      articleRepository.findAll(skip, take, filters),
      articleRepository.count(filters),
    ]);

    return {
      data: articles.map((a) => this.toListResponse(a)),
      pagination: getPaginationMeta(page, limit, total),
    };
  }

  async findById(id: string): Promise<ArticleDetailResponse> {
    const article = await articleRepository.findById(id);
    if (!article) {
      throw new NotFoundException("Artikel");
    }
    return this.toDetailResponse(article);
  }

  async create(dto: CreateArticleDto): Promise<ArticleCreateResponse> {
    // Generate slug from title
    let slug = slugify(dto.title);

    // Check if slug already exists, append number if so
    const existingSlug = await articleRepository.findBySlug(slug);
    if (existingSlug) {
      slug = `${slug}-${Date.now()}`;
    }

    const article = await articleRepository.create({
      id: generateId("art"),
      slug,
      ...dto,
    });

    return {
      id: article.id,
      title: article.title,
      slug: article.slug,
      status: article.status,
      created_at: article.createdAt.toISOString(),
    };
  }

  async update(id: string, dto: UpdateArticleDto): Promise<ArticleDetailResponse> {
    const existing = await articleRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("Artikel");
    }

    const updateData: UpdateArticleDto & { slug?: string } = { ...dto };

    // If title is updated, regenerate slug
    if (dto.title && dto.title !== existing.title) {
      let newSlug = slugify(dto.title);
      const existingSlug = await articleRepository.findBySlug(newSlug);
      if (existingSlug && existingSlug.id !== id) {
        newSlug = `${newSlug}-${Date.now()}`;
      }
      updateData.slug = newSlug;
    }

    const article = await articleRepository.update(id, updateData);
    return this.toDetailResponse(article);
  }

  async delete(id: string): Promise<void> {
    const existing = await articleRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("Artikel");
    }
    await articleRepository.delete(id);
  }
}

export const articleService = new ArticleService();
