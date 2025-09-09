import { Router } from "express";
import AuthController from "./controller/auth.controller"
import { checkToken } from "../../imports";


const router:Router= Router();


router.post("/signup",AuthController.signup);
router.post("/google-login",AuthController.googleLogin);
router.post("/login",AuthController.userLogin);
router.post("/verify-otp",AuthController.verifyEmailOTP);
router.post("/resend-otp",AuthController.resendOTP);
router.post("/forget-password",AuthController.forgotPassword);
router.put("/reset-password",checkToken,AuthController.resetPassword);


export default router;