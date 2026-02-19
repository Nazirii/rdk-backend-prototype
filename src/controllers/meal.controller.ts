import { Request, Response, NextFunction } from "express";
import { mealService } from "../services/meal.service";
import { sendSuccess } from "../utils/response";
import { getPaginationParams } from "../utils/pagination";
import { MealQueryParams } from "../types/meal.types";

export class MealController {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { page, limit } = getPaginationParams(
        req.query.page as string,
        req.query.limit as string
      );

      const params: MealQueryParams = {
        type: req.query.type as string,
        date: req.query.date as string,
        week: req.query.week as string,
      };

      const result = await mealService.findAll(page, limit, params);
      sendSuccess(res, result.data, 200, undefined, result.pagination);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const meal = await mealService.findById(req.params.id);
      sendSuccess(res, meal);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const meal = await mealService.create(req.body);
      sendSuccess(res, meal, 201, "Jadwal meal berhasil dibuat");
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const meal = await mealService.update(req.params.id, req.body);
      sendSuccess(res, meal, 200, "Jadwal meal berhasil diperbarui");
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      await mealService.delete(req.params.id);
      sendSuccess(res, undefined, 200, "Jadwal meal berhasil dihapus");
    } catch (error) {
      next(error);
    }
  }
}

export const mealController = new MealController();
