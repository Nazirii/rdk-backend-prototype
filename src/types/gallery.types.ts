import { QueryParams } from "./common.types";

export interface GalleryQueryParams extends QueryParams {
  category?: string;
  week?: string;
}

export interface CreateGalleryDto {
  title: string;
  caption?: string;
  image: string;
  thumbnail?: string;
  category: string;
  takenAt?: string;
  week: number;
}

export interface UpdateGalleryDto {
  title?: string;
  caption?: string;
  image?: string;
  thumbnail?: string;
  category?: string;
  takenAt?: string;
  week?: number;
}

export interface GalleryListResponse {
  id: string;
  title: string;
  caption: string | null;
  image: string;
  thumbnail: string | null;
  category: string;
  taken_at: string | null;
  week: number;
  created_at: string;
}

export interface GalleryDetailResponse extends GalleryListResponse {
  updated_at: string;
}

export interface GalleryCreateResponse {
  id: string;
  title: string;
  created_at: string;
}
