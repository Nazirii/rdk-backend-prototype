import { QueryParams } from "./common.types";

export interface TestimonialQueryParams extends QueryParams {}

export interface CreateTestimonialDto {
  name: string;
  title: string;
  photo?: string;
  quote: string;
  order: number;
  isActive?: boolean;
}

export interface UpdateTestimonialDto {
  name?: string;
  title?: string;
  photo?: string;
  quote?: string;
  order?: number;
  isActive?: boolean;
}

export interface TestimonialListResponse {
  id: string;
  name: string;
  title: string;
  photo: string | null;
  quote: string;
  order: number;
  is_active: boolean;
  created_at: string;
}

export interface TestimonialDetailResponse extends TestimonialListResponse {
  updated_at: string;
}

export interface TestimonialCreateResponse {
  id: string;
  name: string;
  created_at: string;
}
