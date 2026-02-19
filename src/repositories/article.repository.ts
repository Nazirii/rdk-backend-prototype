import { prisma } from "../config/database";
import { ArticleStatus } from "../../generated/prisma/enums";
import { CreateArticleDto, UpdateArticleDto } from "../types/article.types";

export interface ArticleFilters {
  category?: string;
  status?: ArticleStatus;
  search?: string;
}

export class ArticleRepository {
  async findAll(
    skip: number = 0,
    take: number = 10,
    filters: ArticleFilters = {}
  ) {
    const where: Record<string, unknown> = {};

    if (filters.category && filters.category !== "all") {
      where.category = filters.category;
    }

    if (filters.status) {
      where.status = filters.status;
    }

    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: "insensitive" } },
        { content: { contains: filters.search, mode: "insensitive" } },
      ];
    }

    return prisma.article.findMany({
      where,
      skip,
      take,
      orderBy: { createdAt: "desc" },
    });
  }

  async count(filters: ArticleFilters = {}) {
    const where: Record<string, unknown> = {};

    if (filters.category && filters.category !== "all") {
      where.category = filters.category;
    }

    if (filters.status) {
      where.status = filters.status;
    }

    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: "insensitive" } },
        { content: { contains: filters.search, mode: "insensitive" } },
      ];
    }

    return prisma.article.count({ where });
  }

  async findById(id: string) {
    return prisma.article.findUnique({
      where: { id },
    });
  }

  async findBySlug(slug: string) {
    return prisma.article.findUnique({
      where: { slug },
    });
  }

  async create(data: CreateArticleDto & { id: string; slug: string }) {
    const createData: Record<string, unknown> = {
      id: data.id,
      title: data.title,
      slug: data.slug,
      content: data.content,
      excerpt: data.excerpt,
      thumbnail: data.thumbnail,
      category: data.category,
      week: data.week,
      status: data.status || "draft",
      authorName: data.authorName,
    };

    if (data.status === "published") {
      createData.publishedAt = new Date();
    }

    return prisma.article.create({
      data: createData as any,
    });
  }

  async update(id: string, data: UpdateArticleDto & { slug?: string }) {
    const updateData: Record<string, unknown> = { ...data };

    if (data.status === "published") {
      const existing = await this.findById(id);
      if (existing && !existing.publishedAt) {
        updateData.publishedAt = new Date();
      }
    }
      
    return prisma.article.update({
      where: { id },
      data: updateData as any,
    });
  }

  async delete(id: string) {
    return prisma.article.delete({
      where: { id },
    });
  }
}

export const articleRepository = new ArticleRepository();
