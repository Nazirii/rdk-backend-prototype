import { Router } from "express";
import { articleController } from "../controllers/article.controller";
import { validate } from "../middlewares/validation.middleware";
import { createArticleSchema, updateArticleSchema } from "../validators/article.validator";

const router = Router();

router.get("/", articleController.findAll.bind(articleController));
// router.get("/", (req, res, next) => {
//   res.json({ message: "Hello from article routes!" });
// });
router.get("/:id", articleController.findById.bind(articleController));
router.post("/", validate(createArticleSchema), articleController.create.bind(articleController));
router.put("/:id", validate(updateArticleSchema), articleController.update.bind(articleController));
router.delete("/:id", articleController.delete.bind(articleController));

export default router;
