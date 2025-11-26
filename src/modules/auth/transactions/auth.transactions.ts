import { prisma, generateOTP, sendOTPEmail } from "../../../imports";
import { appConfig } from "../../../config/app_config";
import { CreateUserDto, OtpResponse } from "../auth.types";

const OTP_EXPIRY_MINUTES = 10;
const isDevelopment = appConfig.nodeEnv === "development";

class AuthTransactions {
  
  signupTransaction = async (data: CreateUserDto): Promise<OtpResponse> => {
    return prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email: data.email,
          fullName: data.fullName,
          password: data.password,
          stripeCustomerId: data.stripeCustomerId,
        },
      });

      const otp = generateOTP();
      const expires = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

      await tx.userVerification.create({
        data: {
          userId: user.id,
          resetOtp: otp,
          email: data.email,
          expires,
        },
      });

      if (!isDevelopment) {
        await sendOTPEmail({ to: data.email, otp });
      }

      return isDevelopment ? { otp } : {};
    });
  };

  resendOtpTransaction = async (userId: number, email: string): Promise<OtpResponse> => {
    return prisma.$transaction(async (tx) => {
      await tx.userVerification.deleteMany({
        where: { userId },
      });

      const otp = generateOTP();
      const expires = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

      await tx.userVerification.create({
        data: {
          userId,
          resetOtp: otp,
          email,
          expires,
        },
      });

      if (!isDevelopment) {
        await sendOTPEmail({ to: email, otp });
      }

      return isDevelopment ? { otp } : {};
    });
  };

  verifyOtpTransaction = async (email: string, otpId: number): Promise<void> => {
    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { email },
        data: { isEmailVerified: true },
      });

      await tx.userVerification.delete({
        where: { id: otpId },
      });
    });
  };
}

export default new AuthTransactions();
