import { prisma } from "../config/database";
import { CreateTestimonialDto, UpdateTestimonialDto } from "../types/testimonial.types";

export class TestimonialRepository {
  async findAll(skip: number = 0, take: number = 10) {
    return prisma.testimonial.findMany({ skip, take, orderBy: { order: "asc" } });
  }

  async count() {
    return prisma.testimonial.count();
  }

  async findById(id: string) {
    return prisma.testimonial.findUnique({ where: { id } });
  }

  async create(data: CreateTestimonialDto & { id: string }) {
    return prisma.testimonial.create({
      data: {
        id: data.id,
        name: data.name,
        title: data.title,
        photo: data.photo,
        quote: data.quote,
        order: data.order,
        isActive: data.isActive ?? true,
      },
    });
  }

  async update(id: string, data: UpdateTestimonialDto) {
    return prisma.testimonial.update({ where: { id }, data: data as any });
  }

  async delete(id: string) {
    return prisma.testimonial.delete({ where: { id } });
  }
}

export const testimonialRepository = new TestimonialRepository();
