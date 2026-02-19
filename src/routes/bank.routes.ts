import { Router } from "express";
import { bankController } from "../controllers/bank.controller";
import { validate } from "../middlewares/validation.middleware";
import { createBankSchema, updateBankSchema } from "../validators/bank.validator";

const router = Router();

router.get("/", bankController.findAll.bind(bankController));
router.post("/", validate(createBankSchema), bankController.create.bind(bankController));
router.put("/:id", validate(updateBankSchema), bankController.update.bind(bankController));
router.delete("/:id", bankController.delete.bind(bankController));

export default router;
