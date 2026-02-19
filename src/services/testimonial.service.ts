import { testimonialRepository } from "../repositories/testimonial.repository";
import {
  CreateTestimonialDto,
  UpdateTestimonialDto,
  TestimonialListResponse,
  TestimonialDetailResponse,
  TestimonialCreateResponse,
} from "../types/testimonial.types";
import { NotFoundException } from "../exceptions";
import { generateId, getSkipTake, getPaginationMeta } from "../utils";
import { PaginationMeta } from "../utils/response";

type TestimonialData = {
  id: string;
  name: string;
  title: string;
  photo: string | null;
  quote: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export class TestimonialService {
  private toListResponse(t: TestimonialData): TestimonialListResponse {
    return {
      id: t.id,
      name: t.name,
      title: t.title,
      photo: t.photo,
      quote: t.quote,
      order: t.order,
      is_active: t.isActive,
      created_at: t.createdAt.toISOString(),
    };
  }

  private toDetailResponse(t: TestimonialData): TestimonialDetailResponse {
    return {
      ...this.toListResponse(t),
      updated_at: t.updatedAt.toISOString(),
    };
  }

  async findAll(
    page: number,
    limit: number
  ): Promise<{ data: TestimonialListResponse[]; pagination: PaginationMeta }> {
    const { skip, take } = getSkipTake(page, limit);

    const [testimonials, total] = await Promise.all([
      testimonialRepository.findAll(skip, take),
      testimonialRepository.count(),
    ]);

    return {
      data: testimonials.map((t) => this.toListResponse(t)),
      pagination: getPaginationMeta(page, limit, total),
    };
  }

  async findById(id: string): Promise<TestimonialDetailResponse> {
    const testimonial = await testimonialRepository.findById(id);
    if (!testimonial) {
      throw new NotFoundException("Testimonial");
    }
    return this.toDetailResponse(testimonial);
  }

  async create(dto: CreateTestimonialDto): Promise<TestimonialCreateResponse> {
    const testimonial = await testimonialRepository.create({
      id: generateId("tsm"),
      ...dto,
    });

    return {
      id: testimonial.id,
      name: testimonial.name,
      created_at: testimonial.createdAt.toISOString(),
    };
  }

  async update(id: string, dto: UpdateTestimonialDto): Promise<TestimonialDetailResponse> {
    const existing = await testimonialRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("Testimonial");
    }

    const testimonial = await testimonialRepository.update(id, dto);
    return this.toDetailResponse(testimonial);
  }

  async delete(id: string): Promise<void> {
    const existing = await testimonialRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("Testimonial");
    }
    await testimonialRepository.delete(id);
  }
}

export const testimonialService = new TestimonialService();
