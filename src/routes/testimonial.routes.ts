import { Router } from "express";
import { testimonialController } from "../controllers/testimonial.controller";
import { validate } from "../middlewares/validation.middleware";
import { createTestimonialSchema, updateTestimonialSchema } from "../validators/testimonial.validator";

const router = Router();

router.get("/", testimonialController.findAll.bind(testimonialController));
router.get("/:id", testimonialController.findById.bind(testimonialController));
router.post("/", validate(createTestimonialSchema), testimonialController.create.bind(testimonialController));
router.put("/:id", validate(updateTestimonialSchema), testimonialController.update.bind(testimonialController));
router.delete("/:id", testimonialController.delete.bind(testimonialController));

export default router;
