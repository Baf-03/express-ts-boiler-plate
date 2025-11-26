import { Request, Response, asyncHandler, sendCreated, sendSuccess } from "../../../imports";
import authServices from "../services/auth.services";
import {
  SignupInput,
  LoginInput,
  VerifyOtpInput,
  EmailInput,
  ResetPasswordInput,
  GoogleLoginInput,
} from "../schemas";

class AuthController {
  
  signup = asyncHandler(async (req: Request, res: Response) => {
    const data = req.body as SignupInput;
    const result = await authServices.signup(data);
    return sendCreated(res, result, "Account created. Please verify your email using the OTP sent.");
  });

  login = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body as LoginInput;
    const { user, token } = await authServices.login(email, password);
    return sendSuccess(res, { user, token }, "Login successful");
  });

  verifyOtp = asyncHandler(async (req: Request, res: Response) => {
    const { email, otp } = req.body as VerifyOtpInput;
    const { user, token } = await authServices.verifyOtp(email, otp);
    return sendSuccess(res, { user, token }, "Email verified successfully");
  });

  resendOtp = asyncHandler(async (req: Request, res: Response) => {
    const { email } = req.body as EmailInput;
    const result = await authServices.resendOtp(email);
    return sendSuccess(res, result, "OTP sent successfully");
  });

  forgotPassword = asyncHandler(async (req: Request, res: Response) => {
    const { email } = req.body as EmailInput;
    const result = await authServices.forgotPassword(email);
    return sendSuccess(res, result, "Password reset OTP sent to your email");
  });

  resetPassword = asyncHandler(async (req: Request, res: Response) => {
    const { newPassword } = req.body as ResetPasswordInput;
    await authServices.resetPassword(req.user.id, newPassword);
    return sendSuccess(res, {}, "Password reset successfully");
  });

  googleLogin = asyncHandler(async (req: Request, res: Response) => {
    const { token } = req.body as GoogleLoginInput;
    const { user, token: jwtToken } = await authServices.googleLogin(token);
    return sendSuccess(res, { user, token: jwtToken }, "Google login successful");
  });
}

export default new AuthController();
