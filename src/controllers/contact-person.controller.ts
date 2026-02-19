import { Request, Response, NextFunction } from "express";
import { contactPersonService } from "../services/contact-person.service";
import { sendSuccess } from "../utils/response";

export class ContactPersonController {
  async findAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const contacts = await contactPersonService.findAll();
      sendSuccess(res, contacts);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const contact = await contactPersonService.create(req.body);
      sendSuccess(res, contact, 201, "Contact person berhasil ditambahkan");
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      const contact = await contactPersonService.update(req.params.id, req.body);
      sendSuccess(res, contact, 200, "Contact person berhasil diperbarui");
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
      await contactPersonService.delete(req.params.id);
      sendSuccess(res, undefined, 200, "Contact person berhasil dihapus");
    } catch (error) {
      next(error);
    }
  }
}

export const contactPersonController = new ContactPersonController();
