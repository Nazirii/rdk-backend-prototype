import { Request, Response, NextFunction } from "express";
import { landingConfigService } from "../services/landing-config.service";
import { sendSuccess } from "../utils/response";

export class LandingConfigController {
  async getDonationConfig(_req: Request, res: Response, next: NextFunction) {
    try {
      const config = await landingConfigService.getDonationConfig();
      sendSuccess(res, config);
    } catch (error) {
      next(error);
    }
  }

  async updateDonationConfig(req: Request, res: Response, next: NextFunction) {
    try {
      const config = await landingConfigService.updateDonationConfig(req.body);
      sendSuccess(res, config, 200, "Konfigurasi donasi berhasil diperbarui");
    } catch (error) {
      next(error);
    }
  }
}

export const landingConfigController = new LandingConfigController();
