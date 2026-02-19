import { Request, Response, NextFunction } from "express";
import { testimonialService } from "../services/testimonial.service";
import { sendSuccess } from "../utils/response";
import { getPaginationParams } from "../utils/pagination";

export class TestimonialController {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { page, limit } = getPaginationParams(
        req.query.page as string,
        req.query.limit as string
      );

      const result = await testimonialService.findAll(page, limit);
      sendSuccess(res, result.data, 200, undefined, result.pagination);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const testimonial = await testimonialService.findById(req.params.id);
      sendSuccess(res, testimonial);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const testimonial = await testimonialService.create(req.body);
      sendSuccess(res, testimonial, 201, "Testimonial berhasil ditambahkan");
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const testimonial = await testimonialService.update(req.params.id, req.body);
      sendSuccess(res, testimonial, 200, "Testimonial berhasil diperbarui");
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      await testimonialService.delete(req.params.id);
      sendSuccess(res, undefined, 200, "Testimonial berhasil dihapus");
    } catch (error) {
      next(error);
    }
  }
}

export const testimonialController = new TestimonialController();
