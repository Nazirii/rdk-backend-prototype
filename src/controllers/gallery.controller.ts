import { Request, Response, NextFunction } from "express";
import { galleryService } from "../services/gallery.service";
import { sendSuccess } from "../utils/response";
import { getPaginationParams } from "../utils/pagination";
import { GalleryQueryParams } from "../types/gallery.types";

export class GalleryController {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { page, limit } = getPaginationParams(
        req.query.page as string,
        req.query.limit as string
      );

      const params: GalleryQueryParams = {
        category: req.query.category as string,
        week: req.query.week as string,
        search: req.query.search as string,
      };

      const result = await galleryService.findAll(page, limit, params);
      sendSuccess(res, result.data, 200, undefined, result.pagination);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const gallery = await galleryService.findById(req.params.id);
      sendSuccess(res, gallery);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const gallery = await galleryService.create(req.body);
      sendSuccess(res, gallery, 201, "Foto berhasil ditambahkan");
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const gallery = await galleryService.update(req.params.id, req.body);
      sendSuccess(res, gallery, 200, "Foto berhasil diperbarui");
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      await galleryService.delete(req.params.id);
      sendSuccess(res, undefined, 200, "Foto berhasil dihapus");
    } catch (error) {
      next(error);
    }
  }
}

export const galleryController = new GalleryController();
