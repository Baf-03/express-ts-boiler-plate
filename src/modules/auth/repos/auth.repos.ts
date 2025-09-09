import { Request } from 'express';
import { HttpError } from '../../../utils';
import { prisma } from "../../../imports"
import { User } from '@prisma/client';
import Stripe from 'stripe';

interface RegisterDto {
  email: string;
  name: string;
  password: string;
}

class AuthRepos {

  emailExist = async ({ email }: { email: string }) => {
    return await prisma.user.findUnique({
      where: {
        email
      }
    })
  }

  idExist = async ({ id }: { id: number }) => {
    return await prisma.user.findUnique({
      where: {
        id
      }
    })
  }

  findUserByEmail = async ({ email }: { email: string }) => {
    return await prisma.user.findUnique({
      where: {
        email
      }
    })
  }

  create = async (userData: { email: string; fullName: string; password: string, stripeCustomerId: string }): Promise<User> => {
    return await prisma.user.create({
      data: {
        email: userData.email,
        fullName: userData.fullName,
        password: userData.password,
        stripeCustomerId: userData.stripeCustomerId
      },
    });
  }

  saveOtp = async ({ userId, otp, email }: { userId: number; otp: number, email: string }) => {
    const expires = new Date(Date.now() + 10 * 60 * 1000);
    await prisma.userVerification.create({
      data: {
        userId,
        resetOtp: otp,
        expires, email
      },
    });

    return otp;
  }

  findLatestOTPByEmail = async (email: string) => {
    try {
      return await prisma.userVerification.findFirst({
        where: { email },
        orderBy: { createdAt: "desc" },
      });
    } catch (err) {
      throw HttpError.customError({
        message: "Internal Server Error",
        errorCode: "otp_fetch_error",
        statusCode: 500,
      });
    }
  };

  deleteOTPById = async (id: number) => {
    try {
      await prisma.userVerification.deleteMany({
        where: { userId: id },
      });
    } catch (err) {
      console.log(err)
      throw HttpError.customError({
        message: "Internal Server Error",
        errorCode: "otp_deletion_error",
        statusCode: 500,
      });
    }
  };

  updateUserVerification = async (email: string) => {
    try {
      await prisma.user.update({
        where: { email },
        data: { isEmailVerified: true },
      });
    } catch (err) {
      throw HttpError.customError({
        message: "Internal Server Error",
        errorCode: "user_update_error",
        statusCode: 500,
      });
    }
  };

  updatedPassword = async ({ id, hashedPassword }: { id: number, hashedPassword: string }) => {
    await prisma.user.update({
      where: { id: +id },
      data: { password: hashedPassword },
    });
  }

  updatePoints = async ({pointChange,curr_points,reportedBy}:{pointChange:number,curr_points:number,reportedBy:number}) => {
    await prisma.user.update({
        where: {
          id: reportedBy
        },
        data: {
          points:curr_points + pointChange
        }
      })
  }

  createGoogleUser = async ({ name, email, googleId, profile_img }: { name: string, email: string, googleId: string, profile_img: string }) => {
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecretKey) {
      throw HttpError.internalServerError("Stripe secret key is not defined");
    }
    const stripe = new Stripe(stripeSecretKey);

    // Create a Stripe customer
    const customer = await stripe.customers.create({
      email,
      name,
    });
    return await prisma.user.create({
      data: {
        fullName: name,
        email,
        googleId,
        url: profile_img,
        isEmailVerified: true,
        role: "USER",
        provider: "GOOGLE",
        stripeCustomerId: customer.id
      },
    });
  };



}

export default new AuthRepos();