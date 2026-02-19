import { Router } from "express";
import { mealController } from "../controllers/meal.controller";
import { validate } from "../middlewares/validation.middleware";
import { createMealSchema, updateMealSchema } from "../validators/meal.validator";

const router = Router();

router.get("/", mealController.findAll.bind(mealController));
router.get("/:id", mealController.findById.bind(mealController));
router.post("/", validate(createMealSchema), mealController.create.bind(mealController));
router.put("/:id", validate(updateMealSchema), mealController.update.bind(mealController));
router.delete("/:id", mealController.delete.bind(mealController));

export default router;
