import { Request, Response, NextFunction } from "express";
import { eventService } from "../services/event.service";
import { sendSuccess } from "../utils/response";
import { getPaginationParams } from "../utils/pagination";
import { EventQueryParams } from "../types/event.types";

export class EventController {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { page, limit } = getPaginationParams(
        req.query.page as string,
        req.query.limit as string
      );

      const params: EventQueryParams = {
        type: req.query.type as string,
        week: req.query.week as string,
        status: req.query.status as string,
        search: req.query.search as string,
      };

      const result = await eventService.findAll(page, limit, params);
      sendSuccess(res, result.data, 200, undefined, result.pagination);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const event = await eventService.findById(req.params.id);
      sendSuccess(res, event);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const event = await eventService.create(req.body);
      sendSuccess(res, event, 201, "Event berhasil dibuat");
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const event = await eventService.update(req.params.id, req.body);
      sendSuccess(res, event, 200, "Event berhasil diperbarui");
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      await eventService.delete(req.params.id);
      sendSuccess(res, undefined, 200, "Event berhasil dihapus");
    } catch (error) {
      next(error);
    }
  }
}

export const eventController = new EventController();
