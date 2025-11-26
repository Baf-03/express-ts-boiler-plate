import { Router } from "../imports";
import { authRoutes, userRoutes, uploadRoutes } from "./index";

const router = Router();

// Auth routes
router.use("/auth", authRoutes);

// User routes
router.use("/user", userRoutes);

// Upload routes
router.use("/imgs", uploadRoutes);

export default router;
