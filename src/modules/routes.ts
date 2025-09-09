
import { Router } from "express";
import authRoutes from "./auth/auth.routes";
import userRoutes from "./user/user.routes";
import imgRoutes from "./imgs/imgs.routes";

const router:Router= Router();

router.use("/auth",authRoutes);
router.use("/user",userRoutes);
router.use("/imgs",imgRoutes);


export default router;