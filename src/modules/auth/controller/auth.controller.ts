import { asyncHandler, encryptpass, HttpError, sendResponse } from "../../../imports";
import authServices from "../services/auth.services"
import { Request, Response } from "../../../imports";
import authRepos from "../repos/auth.repos";


class AuthController {

   signup = asyncHandler(async (req: Request, res: Response) => {

      const otp =await authServices.signupPipeLine(req);

      return sendResponse(res, 201, "User created. Please verify your email using the OTP sent.",{otp});

   });

   userLogin = asyncHandler(async (req: Request, res: Response) => {

      if (!req.body) {

         return sendResponse(res, 400, "required fields are missing!");

      }

      const { email, password } = req.body;

      if (!email || !password) {

         return sendResponse(res, 400, "required fields are missing!");

      }

      let user = await authRepos.emailExist({ email });

      if (!user) {

         return sendResponse(res, 404, "Either email or passowrd incorrect!");

      }

      const { token } = await authServices.loginPipeline(email, password, user);
      
      return sendResponse(res, 200, "Successfully logged in!", { user, token });

   });

   verifyEmailOTP = asyncHandler(
      async (req: Request, res: Response) => {
         if (!req.body) {
            return sendResponse(res, 400, "Required fields are missing!");
         }
         const { email, otp } = req.body;

         if (!email || !otp) {
            return sendResponse(res, 400, "Required fields are missing!");
         }
         const { user, token } = await authServices.verifyEmailOTPPipeline(email, otp);
         return sendResponse(res, 200, "Email verified successfully", { user, token });
      }
   )

   resendOTP = asyncHandler(async (req: Request, res: Response) => {
      const { email } = req.body;

      if (!email) {
         return sendResponse(res, 400, "Email is required!");
      }

      await authServices.resendOTPPipeline(email);
      return sendResponse(res, 200, "OTP sent successfully");

   });

   forgotPassword = asyncHandler(
      async (req: Request, res: Response) => {
         if (!req.body) {
            return sendResponse(res, 400, "Email is required");
         }
         const { email } = req.body;

         if (!email) {
            return sendResponse(res, 400, "Email is required");
         }
        const otp= await authServices.forgotPasswordPipeline(email);
         return sendResponse(res, 200, "OTP sent to your email for password reset",{otp});
      }
   )

   resetPassword = asyncHandler(async (req: Request, res: Response) => {
      if (!req.body) {
         return res.status(400).json({
            status: false,
            message: "Email, OTP, and new password are required.",
         });
      }

      const { newPassword } = req.body;
      const { id } = req.user;
      if (!newPassword) {
         return res.status(400).json({
            status: false,
            message: "Email, OTP, and new password are required.",
         });
      }

      const hashedPassword = await encryptpass(newPassword);

      const updatedUser = await authRepos.updatedPassword({ id, hashedPassword })
      return res.json({
         status: true,
         message: "Password reset successfully.",
         data: updatedUser,
      });
   })

   googleLogin = asyncHandler(
      async (req: Request, res: Response)  => {
         const { token } = req.body;

         if (!token) {
            return sendResponse(res, 400, "Google token is required");
         }

         const { user, jwtToken } = await authServices.googleLoginPipeline(token);
         return sendResponse(res, 200, "Successfully logged in with Google", { ...user, token: jwtToken });

      }
   )
}

export default new AuthController()