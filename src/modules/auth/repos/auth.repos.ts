import { prisma } from "../../../imports";
import { User } from "@prisma/client";
import Stripe from "stripe";
import { appConfig } from "../../../config/app_config";
import { CreateUserDto, CreateGoogleUserDto, SaveOtpDto } from "../auth.types";

const OTP_EXPIRY_MINUTES = 10;

class AuthRepos {
  
  findByEmail = async (email: string): Promise<User | null> => {
    return prisma.user.findUnique({ where: { email } });
  };

  findById = async (id: number): Promise<User | null> => {
    return prisma.user.findUnique({ where: { id } });
  };

  emailExists = async (email: string): Promise<boolean> => {
    const user = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    return !!user;
  };

  create = async (data: CreateUserDto): Promise<User> => {
    return prisma.user.create({
      data: {
        email: data.email,
        fullName: data.fullName,
        password: data.password,
        stripeCustomerId: data.stripeCustomerId,
      },
    });
  };

  createGoogleUser = async (data: CreateGoogleUserDto): Promise<User> => {
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecretKey) {
      throw new Error("Stripe secret key is not configured");
    }
    
    const stripe = new Stripe(stripeSecretKey);
    const customer = await stripe.customers.create({
      email: data.email,
      name: data.name,
    });

    return prisma.user.create({
      data: {
        fullName: data.name,
        email: data.email,
        googleId: data.googleId,
        url: data.profileImg,
        isEmailVerified: true,
        role: "USER",
        provider: "GOOGLE",
        stripeCustomerId: customer.id,
      },
    });
  };

  updatePassword = async (id: number, hashedPassword: string): Promise<void> => {
    await prisma.user.update({
      where: { id },
      data: { password: hashedPassword },
    });
  };

  updateEmailVerification = async (email: string): Promise<void> => {
    await prisma.user.update({
      where: { email },
      data: { isEmailVerified: true },
    });
  };

  updatePoints = async (userId: number, pointChange: number): Promise<void> => {
    await prisma.user.update({
      where: { id: userId },
      data: { points: { increment: pointChange } },
    });
  };

  // ============================================
  // OTP Operations
  // ============================================

  saveOtp = async (data: SaveOtpDto): Promise<void> => {
    const expires = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);
    await prisma.userVerification.create({
      data: {
        userId: data.userId,
        resetOtp: data.otp,
        email: data.email,
        expires,
      },
    });
  };

  findLatestOtp = async (email: string) => {
    return prisma.userVerification.findFirst({
      where: { email },
      orderBy: { createdAt: "desc" },
    });
  };

  deleteUserOtps = async (userId: number): Promise<void> => {
    await prisma.userVerification.deleteMany({
      where: { userId },
    });
  };

  deleteOtpById = async (otpId: number): Promise<void> => {
    await prisma.userVerification.delete({
      where: { id: otpId },
    });
  };
}

export default new AuthRepos();
