import { Router } from "express";
import { eventController } from "../controllers/event.controller";
import { validate } from "../middlewares/validation.middleware";
import { createEventSchema, updateEventSchema } from "../validators/event.validator";

const router = Router();

router.get("/", eventController.findAll.bind(eventController));
router.get("/:id", eventController.findById.bind(eventController));
router.post("/", validate(createEventSchema), eventController.create.bind(eventController));
router.put("/:id", validate(updateEventSchema), eventController.update.bind(eventController));
router.delete("/:id", eventController.delete.bind(eventController));

export default router;
