import { galleryRepository, GalleryFilters } from "../repositories/gallery.repository";
import {
  CreateGalleryDto,
  UpdateGalleryDto,
  GalleryQueryParams,
  GalleryListResponse,
  GalleryDetailResponse,
  GalleryCreateResponse,
} from "../types/gallery.types";
import { NotFoundException } from "../exceptions";
import { generateId, formatDateOnly, getSkipTake, getPaginationMeta } from "../utils";
import { PaginationMeta } from "../utils/response";

type GalleryData = {
  id: string;
  title: string;
  caption: string | null;
  image: string;
  thumbnail: string | null;
  category: string;
  takenAt: Date | null;
  week: number;
  createdAt: Date;
  updatedAt: Date;
};

export class GalleryService {
  private toListResponse(gallery: GalleryData): GalleryListResponse {
    return {
      id: gallery.id,
      title: gallery.title,
      caption: gallery.caption,
      image: gallery.image,
      thumbnail: gallery.thumbnail,
      category: gallery.category,
      taken_at: gallery.takenAt ? formatDateOnly(gallery.takenAt) : null,
      week: gallery.week,
      created_at: gallery.createdAt.toISOString(),
    };
  }

  private toDetailResponse(gallery: GalleryData): GalleryDetailResponse {
    return {
      ...this.toListResponse(gallery),
      updated_at: gallery.updatedAt.toISOString(),
    };
  }

  async findAll(
    page: number,
    limit: number,
    params: GalleryQueryParams
  ): Promise<{ data: GalleryListResponse[]; pagination: PaginationMeta }> {
    const { skip, take } = getSkipTake(page, limit);

    const filters: GalleryFilters = {
      category: params.category,
      search: params.search,
    };

    if (params.week) {
      filters.week = parseInt(params.week, 10);
    }

    const [galleries, total] = await Promise.all([
      galleryRepository.findAll(skip, take, filters),
      galleryRepository.count(filters),
    ]);

    return {
      data: galleries.map((g) => this.toListResponse(g)),
      pagination: getPaginationMeta(page, limit, total),
    };
  }

  async findById(id: string): Promise<GalleryDetailResponse> {
    const gallery = await galleryRepository.findById(id);
    if (!gallery) {
      throw new NotFoundException("Foto");
    }
    return this.toDetailResponse(gallery);
  }

  async create(dto: CreateGalleryDto): Promise<GalleryCreateResponse> {
    const gallery = await galleryRepository.create({
      id: generateId("gal"),
      ...dto,
    });

    return {
      id: gallery.id,
      title: gallery.title,
      created_at: gallery.createdAt.toISOString(),
    };
  }

  async update(id: string, dto: UpdateGalleryDto): Promise<GalleryDetailResponse> {
    const existing = await galleryRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("Foto");
    }

    const gallery = await galleryRepository.update(id, dto);
    return this.toDetailResponse(gallery);
  }

  async delete(id: string): Promise<void> {
    const existing = await galleryRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("Foto");
    }
    await galleryRepository.delete(id);
  }
}

export const galleryService = new GalleryService();
