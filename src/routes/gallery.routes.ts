import { Router } from "express";
import { galleryController } from "../controllers/gallery.controller";
import { validate } from "../middlewares/validation.middleware";
import { createGallerySchema, updateGallerySchema } from "../validators/gallery.validator";

const router = Router();

router.get("/", galleryController.findAll.bind(galleryController));
router.get("/:id", galleryController.findById.bind(galleryController));
router.post("/", validate(createGallerySchema), galleryController.create.bind(galleryController));
router.put("/:id", validate(updateGallerySchema), galleryController.update.bind(galleryController));
router.delete("/:id", galleryController.delete.bind(galleryController));

export default router;
