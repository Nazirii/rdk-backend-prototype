import { Request, Response, NextFunction } from "express";
import { bankService } from "../services/bank.service";
import { sendSuccess } from "../utils/response";

export class BankController {
  async findAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const banks = await bankService.findAll();
      sendSuccess(res, banks);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const bank = await bankService.create(req.body);
      sendSuccess(res, bank, 201, "Bank berhasil ditambahkan");
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const bank = await bankService.update(req.params.id, req.body);
      sendSuccess(res, bank, 200, "Bank berhasil diperbarui");
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      await bankService.delete(req.params.id);
      sendSuccess(res, undefined, 200, "Bank berhasil dihapus");
    } catch (error) {
      next(error);
    }
  }
}

export const bankController = new BankController();
