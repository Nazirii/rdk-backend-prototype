import { bankService } from "./bank.service";
import { contactPersonService } from "./contact-person.service";
import { dropPointService } from "./drop-point.service";
import { landingConfigRepository } from "../repositories/landing-config.repository";
import { DonationConfigResponse, UpdateDonationConfigDto } from "../types/landing-config.types";
import { generateId } from "../utils";
import { contactPersonRepository } from "../repositories/contact-person.repository";

export class LandingConfigService {
  async getDonationConfig(): Promise<DonationConfigResponse> {
    const [banks, contacts, dropPoint, config] = await Promise.all([
      bankService.findAll(),
      contactPersonService.findAll(),
      dropPointService.findFirst(),
      landingConfigRepository.findFirst(),
    ]);

    return {
      money_donation: {
        banks,
        qris: {
          label: config?.qrisLabel || null,
          image: config?.qrisImage || null,
          description: config?.qrisDescription || null,
        },
      },
      logistic_donation: {
        drop_point: dropPoint,
        needed_items: config?.donationNeededItems || [],
        instructions: config?.donationInstructions || [],
      },
      contact_persons: contacts,
    };
  }

  async updateDonationConfig(dto: UpdateDonationConfigDto): Promise<DonationConfigResponse> {
    // Update QRIS config
    if (dto.money_donation?.qris) {
      const qris = dto.money_donation.qris;
      await landingConfigRepository.upsert({
        qrisLabel: qris.label,
        qrisImage: qris.image,
        qrisDescription: qris.description,
      });
    }

    // Update logistic donation
    if (dto.logistic_donation) {
      const configData: Record<string, unknown> = {};

      if (dto.logistic_donation.drop_point) {
        await dropPointService.upsert(dto.logistic_donation.drop_point);
      }

      if (dto.logistic_donation.needed_items) {
        configData.donationNeededItems = dto.logistic_donation.needed_items;
      }

      if (dto.logistic_donation.instructions) {
        configData.donationInstructions = dto.logistic_donation.instructions;
      }

      if (Object.keys(configData).length > 0) {
        await landingConfigRepository.upsert(configData);
      }
    }

    // Update contact persons (replace all)
    if (dto.contact_persons) {
      await contactPersonRepository.deleteAll();
      for (const cp of dto.contact_persons) {
        await contactPersonRepository.create({
          id: generateId("cp"),
          ...cp,
        });
      }
    }

    return this.getDonationConfig();
  }
}

export const landingConfigService = new LandingConfigService();
