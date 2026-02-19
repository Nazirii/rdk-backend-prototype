import { Router } from "express";
import { contactPersonController } from "../controllers/contact-person.controller";
import { validate } from "../middlewares/validation.middleware";
import { createContactPersonSchema, updateContactPersonSchema } from "../validators/contact-person.validator";

const router = Router();

router.get("/", contactPersonController.findAll.bind(contactPersonController));
router.post("/", validate(createContactPersonSchema), contactPersonController.create.bind(contactPersonController));
router.put("/:id", validate(updateContactPersonSchema), contactPersonController.update.bind(contactPersonController));
router.delete("/:id", contactPersonController.delete.bind(contactPersonController));

export default router;
