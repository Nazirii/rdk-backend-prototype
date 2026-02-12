import { Request, Response, NextFunction } from "express";
import { articleService } from "../services/article.service";
import { sendSuccess } from "../utils/response";
import { getPaginationParams } from "../utils/pagination";
import { ArticleQueryParams } from "../types/article.types";

export class ArticleController {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { page, limit } = getPaginationParams(
        req.query.page as string,
        req.query.limit as string
      );

      const params: ArticleQueryParams = {
        category: req.query.category as string,
        status: req.query.status as string,
        search: req.query.search as string,
      };

      const result = await articleService.findAll(page, limit, params);
      sendSuccess(res, result.data, 200, undefined, result.pagination);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const article = await articleService.findById(req.params.id);
      sendSuccess(res, article);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const article = await articleService.create(req.body);
      sendSuccess(res, article, 201, "Artikel berhasil dibuat");
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const article = await articleService.update(req.params.id, req.body);
      sendSuccess(res, article, 200, "Artikel berhasil diperbarui");
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      await articleService.delete(req.params.id);
      sendSuccess(res, undefined, 200, "Artikel berhasil dihapus");
    } catch (error) {
      next(error);
    }
  }
}

export const articleController = new ArticleController();
