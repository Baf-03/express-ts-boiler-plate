import { comparepassword, encryptpass, generateToken, HttpError, jwt } from "../../../imports";
import { appConfig } from "../../../config/app_config";
import { User } from "@prisma/client";
import Stripe from "stripe";
import authRepos from "../repos/auth.repos";
import authTransactions from "../transactions/auth.transactions";
import { SignupInput } from "../schemas";
import { GoogleJwtPayload, JwtPayload, OtpResponse, sanitizeUser, SafeUser } from "../auth.types";

const isDevelopment = appConfig.nodeEnv === "development";

class AuthServices {
  
  // ============================================
  // Signup
  // ============================================
  
  signup = async (data: SignupInput): Promise<OtpResponse> => {
    const emailExists = await authRepos.emailExists(data.email);
    if (emailExists) {
      throw HttpError.alreadyExists("Email already in use");
    }

    const hashedPassword = await encryptpass(data.password);
    const stripeCustomerId = await this.createStripeCustomer(data.email, data.fullName);

    return authTransactions.signupTransaction({
      email: data.email,
      fullName: data.fullName,
      password: hashedPassword,
      stripeCustomerId,
    });
  };

  // ============================================
  // Login
  // ============================================
  
  login = async (email: string, password: string): Promise<{ token: string; user: SafeUser }> => {
    const user = await authRepos.findByEmail(email);
    if (!user) {
      throw HttpError.invalidCredentials();
    }

    const isValidPassword = await comparepassword(password, user.password);
    if (!isValidPassword) {
      throw HttpError.invalidCredentials();
    }

    this.validateUserAccess(user);

    if (!user.isEmailVerified) {
      await this.handleUnverifiedEmail(user);
    }

    const token = this.generateUserToken(user);
    return { token, user: sanitizeUser(user) };
  };

  // ============================================
  // OTP Verification
  // ============================================
  
  verifyOtp = async (email: string, otp: number): Promise<{ token: string; user: SafeUser }> => {
    const otpRecord = await authRepos.findLatestOtp(email);
    
    if (!otpRecord) {
      throw HttpError.customError({
        message: "No OTP found for this email",
        errorCode: "otp-not-found",
        statusCode: 400,
      });
    }

    if (otpRecord.resetOtp !== otp) {
      throw HttpError.customError({
        message: "Invalid OTP",
        errorCode: "invalid-otp",
        statusCode: 400,
      });
    }

    if (new Date() > otpRecord.expires) {
      await authRepos.deleteOtpById(otpRecord.id);
      throw HttpError.customError({
        message: "OTP has expired",
        errorCode: "otp-expired",
        statusCode: 400,
      });
    }

    await authTransactions.verifyOtpTransaction(email, otpRecord.id);

    const user = await authRepos.findByEmail(email);
    if (!user) {
      throw HttpError.notFound("User not found");
    }

    const token = this.generateUserToken(user);
    return { token, user: sanitizeUser(user) };
  };

  // ============================================
  // Resend OTP
  // ============================================
  
  resendOtp = async (email: string): Promise<OtpResponse> => {
    const user = await authRepos.findByEmail(email);
    if (!user) {
      throw HttpError.notFound("User not found");
    }

    return authTransactions.resendOtpTransaction(user.id, email);
  };

  // ============================================
  // Forgot Password
  // ============================================
  
  forgotPassword = async (email: string): Promise<OtpResponse> => {
    const user = await authRepos.findByEmail(email);
    if (!user) {
      throw HttpError.notFound("User not found");
    }

    return authTransactions.resendOtpTransaction(user.id, email);
  };

  // ============================================
  // Reset Password
  // ============================================
  
  resetPassword = async (userId: number, newPassword: string): Promise<void> => {
    const hashedPassword = await encryptpass(newPassword);
    await authRepos.updatePassword(userId, hashedPassword);
  };

  // ============================================
  // Google Login
  // ============================================
  
  googleLogin = async (token: string): Promise<{ token: string; user: SafeUser }> => {
    const payload = jwt.decode(token) as GoogleJwtPayload | null;
    
    if (!payload?.email) {
      throw HttpError.customError({
        message: "Invalid Google token",
        errorCode: "invalid-token",
        statusCode: 400,
      });
    }

    let user = await authRepos.findByEmail(payload.email);

    if (!user) {
      user = await authRepos.createGoogleUser({
        name: payload.given_name || "User",
        email: payload.email,
        googleId: token,
        profileImg: payload.picture || "",
      });
    }

    this.validateUserAccess(user);

    const jwtToken = this.generateUserToken(user);
    return { token: jwtToken, user: sanitizeUser(user) };
  };

  // ============================================
  // Private Helpers
  // ============================================

  private validateUserAccess(user: User): void {
    if (user.role.includes("ADMIN")) {
      throw HttpError.unAuthorized("Admins cannot access this portal");
    }

    if (!user.isVerifiedByAdmin) {
      throw HttpError.unAuthorized("Account pending approval. Please contact support.");
    }
  }

  private async handleUnverifiedEmail(user: User): Promise<never> {
    await authTransactions.resendOtpTransaction(user.id, user.email);
    
    throw HttpError.customError({
      message: "Email not verified. A new OTP has been sent to your email.",
      errorCode: "email-not-verified",
      statusCode: 403,
    });
  }

  private generateUserToken(user: User): string {
    const payload: JwtPayload = {
      id: user.id,
      email: user.email,
      roles: user.role,
      isVerified: user.isEmailVerified,
    };
    return generateToken(payload);
  }

  private async createStripeCustomer(email: string, name: string): Promise<string> {
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecretKey) {
      throw HttpError.internalServerError("Payment service not configured");
    }

    const stripe = new Stripe(stripeSecretKey);
    const customer = await stripe.customers.create({ email, name });
    return customer.id;
  }
}

export default new AuthServices();
