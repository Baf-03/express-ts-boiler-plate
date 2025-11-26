import { Router, checkToken, validateBody } from "../../imports";
import AuthController from "./controller/auth.controller";
import {
  signupSchema,
  loginSchema,
  verifyOtpSchema,
  emailSchema,
  resetPasswordSchema,
  googleLoginSchema,
} from "./schemas";

const router: Router = Router();

// Public routes
router.post("/signup", validateBody(signupSchema), AuthController.signup);
router.post("/login", validateBody(loginSchema), AuthController.login);
router.post("/google-login", validateBody(googleLoginSchema), AuthController.googleLogin);
router.post("/verify-otp", validateBody(verifyOtpSchema), AuthController.verifyOtp);
router.post("/resend-otp", validateBody(emailSchema), AuthController.resendOtp);
router.post("/forgot-password", validateBody(emailSchema), AuthController.forgotPassword);

// Protected routes
router.put("/reset-password", checkToken, validateBody(resetPasswordSchema), AuthController.resetPassword);

export default router;
