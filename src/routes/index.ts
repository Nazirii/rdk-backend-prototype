import { Router } from "express";
import userRoutes from "./user.routes";
import articleRoutes from "./article.routes";
import galleryRoutes from "./gallery.routes";
import testimonialRoutes from "./testimonial.routes";
import eventRoutes from "./event.routes";
import mealRoutes from "./meal.routes";
import donationRoutes from "./landing-config.routes";

const router = Router();

router.use("/users", userRoutes);
router.use("/articles", articleRoutes);
router.use("/gallery", galleryRoutes);
router.use("/testimonials", testimonialRoutes);
router.use("/events", eventRoutes);
router.use("/meals", mealRoutes);
router.use("/donations", donationRoutes);

export default router;
