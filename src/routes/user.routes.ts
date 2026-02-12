import { Router } from "express";
import { userController } from "../controllers/user.controller";
import { validate } from "../middlewares/validation.middleware";
import { createUserSchema, updateUserSchema } from "../validators/user.validator";

const router = Router();

router.get("/", userController.findAll.bind(userController));
router.get("/:id", userController.findById.bind(userController));
router.post("/", validate(createUserSchema), userController.create.bind(userController));
router.put("/:id", validate(updateUserSchema), userController.update.bind(userController));
router.delete("/:id", userController.delete.bind(userController));

export default router;
