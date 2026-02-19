import { Router } from "express";
import { landingConfigController } from "../controllers/landing-config.controller";
import { bankController } from "../controllers/bank.controller";
import { contactPersonController } from "../controllers/contact-person.controller";
import { validate } from "../middlewares/validation.middleware";
import { createBankSchema, updateBankSchema } from "../validators/bank.validator";
import { createContactPersonSchema, updateContactPersonSchema } from "../validators/contact-person.validator";
import { updateDonationConfigSchema } from "../validators/landing-config.validator";

const router = Router();

// Donation config (aggregate)
router.get("/config", landingConfigController.getDonationConfig.bind(landingConfigController));
router.put("/config", validate(updateDonationConfigSchema), landingConfigController.updateDonationConfig.bind(landingConfigController));

// Bank CRUD
router.get("/banks", bankController.findAll.bind(bankController));
router.post("/banks", validate(createBankSchema), bankController.create.bind(bankController));
router.put("/banks/:id", validate(updateBankSchema), bankController.update.bind(bankController));
router.delete("/banks/:id", bankController.delete.bind(bankController));

// Contact Person CRUD
router.get("/contacts", contactPersonController.findAll.bind(contactPersonController));
router.post("/contacts", validate(createContactPersonSchema), contactPersonController.create.bind(contactPersonController));
router.put("/contacts/:id", validate(updateContactPersonSchema), contactPersonController.update.bind(contactPersonController));
router.delete("/contacts/:id", contactPersonController.delete.bind(contactPersonController));

export default router;
