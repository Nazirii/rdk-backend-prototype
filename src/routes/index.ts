import { Router } from "express";
import userRoutes from "./user.routes";
import articleRoutes from "./article.routes";

const router = Router();

router.use("/users", userRoutes);
router.use("/articles", articleRoutes);

export default router;
