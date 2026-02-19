import { prisma } from "../config/database";
import { CreateGalleryDto, UpdateGalleryDto } from "../types/gallery.types";

export interface GalleryFilters {
  category?: string;
  week?: number;
  search?: string;
}

export class GalleryRepository {
  async findAll(skip: number = 0, take: number = 10, filters: GalleryFilters = {}) {
    const where: Record<string, unknown> = {};

    if (filters.category && filters.category !== "all") {
      where.category = filters.category;
    }

    if (filters.week) {
      where.week = filters.week;
    }

    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: "insensitive" } },
        { caption: { contains: filters.search, mode: "insensitive" } },
      ];
    }

    return prisma.gallery.findMany({ where, skip, take, orderBy: { createdAt: "desc" } });
  }

  async count(filters: GalleryFilters = {}) {
    const where: Record<string, unknown> = {};

    if (filters.category && filters.category !== "all") {
      where.category = filters.category;
    }

    if (filters.week) {
      where.week = filters.week;
    }

    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: "insensitive" } },
        { caption: { contains: filters.search, mode: "insensitive" } },
      ];
    }

    return prisma.gallery.count({ where });
  }

  async findById(id: string) {
    return prisma.gallery.findUnique({ where: { id } });
  }

  async create(data: CreateGalleryDto & { id: string }) {
    return prisma.gallery.create({
      data: {
        id: data.id,
        title: data.title,
        caption: data.caption,
        image: data.image,
        thumbnail: data.thumbnail,
        category: data.category,
        takenAt: data.takenAt ? new Date(data.takenAt) : null,
        week: data.week,
      },
    });
  }

  async update(id: string, data: UpdateGalleryDto) {
    const updateData: Record<string, unknown> = { ...data };
    if (data.takenAt !== undefined) {
      updateData.takenAt = data.takenAt ? new Date(data.takenAt) : null;
    }
    return prisma.gallery.update({ where: { id }, data: updateData as any });
  }

  async delete(id: string) {
    return prisma.gallery.delete({ where: { id } });
  }
}

export const galleryRepository = new GalleryRepository();
