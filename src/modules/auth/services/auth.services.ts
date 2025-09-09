import { Request } from 'express';
import { comparepassword, encryptpass, generateOTP, HttpError, sendOTPEmail } from '../../../utils';
import { prisma } from "../../../imports"
import { generateToken } from '../../../utils';
import authResp from "../repos/auth.repos"
import authTrans from "../transactions/auth.transactions";
import Stripe from "stripe";
import jwt from "jsonwebtoken";
import { User } from '@prisma/client';
export interface RegisterData {
    email: string;
    fullName: string;
    password: string;
}

// types/auth.ts
export interface JwtPayload {
    id: number;
    email: string;
    email_verified: boolean;
    given_name:string,
    picture:string
}
class AuthServices {
    private async validateRegister(req: Request): Promise<RegisterData> {

        if (!req.body) {
            throw HttpError.missingParameters('Request body is missing');
        }
        const { email, fullName, password } = req.body as RegisterData;

        if (!email || !fullName || !password) {
            throw HttpError.missingParameters('Required fields are missing');
        }

        const emailExist = await authResp.emailExist({ email })
        if (emailExist) {
            throw HttpError.alreadyExists("email already in use!")
        }

        return { email, fullName, password };
    }

    signupPipeLine = async (req: Request) => {


        const { email, fullName, password } = await this.validateRegister(req);

        const hashedPassword = await encryptpass(password);

        const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
        if (!stripeSecretKey) {
            throw HttpError.internalServerError("something went wrong")
        }

        const stripe = new Stripe(stripeSecretKey);
        const customer = await stripe.customers.create({
            email,
            name: fullName
        });
        const {otp} =await authTrans.signupTransaction({ email, fullName, password: hashedPassword, stripeCustomerId: customer.id })
        return otp

    };

    loginPipeline = async (email: string, password: string, user: User) => {
        const validPassword = await comparepassword(password, user.password);
        if (!validPassword) {
            throw HttpError.invalidCredentials();
        }

        // Check account restrictions
        if (user.role.includes("ADMIN")) {
            throw HttpError.unAuthorized();
        }

        if (!user.isVerifiedByAdmin) {
            throw HttpError.unAuthorized();
        }

        // Handle unverified email
        if (!user.isEmailVerified) {
            await authResp.deleteOTPById(user.id);
            const otp = await generateOTP();

            await authResp.saveOtp({ userId: user.id, otp, email });

            await sendOTPEmail({ to: email, otp })
            throw HttpError.validationError(
                "Email not verified. A new OTP has been sent to your email. Please verify your email."
            );
        }

        const userPayload = {
            id: user.id,
            email: user.email,
            roles: user.role,
            isVerified: user.isEmailVerified,
        };

        const token = await generateToken(userPayload);

        return { token, user };
    }

    verifyEmailOTPPipeline = async (email: string, resetOtp: number) => {
        const otpRecord = await authResp.findLatestOTPByEmail(email);

        if (!otpRecord) {
            throw HttpError.customError({
                message: "No OTP found for this email",
                errorCode: "otp_not_found",
                statusCode: 400,
            });
        }

        if (otpRecord.resetOtp !== resetOtp) {
            throw HttpError.customError({
                message: "Invalid OTP",
                errorCode: "invalid_otp",
                statusCode: 400,
            });
        }

        if (new Date() > otpRecord.expires) {
            await authResp.deleteOTPById(otpRecord.id);
            throw HttpError.customError({
                message: "OTP has expired",
                errorCode: "otp_expired",
                statusCode: 400,
            });
        }

        await authResp.updateUserVerification(email);
        await authResp.deleteOTPById(otpRecord.id);

        const user = await authResp.emailExist({ email });

        const userPayload = {
            id: user?.id,
            email: user?.email,
            roles: user?.role,
            isVerified: user?.isEmailVerified,
        };

        const token = await generateToken(userPayload);

        return { user, token };
    };

    resendOTPPipeline = async (email: string) => {
        const user = await authResp.findUserByEmail({ email });

        if (!user) {
            throw HttpError.customError({
                message: "User not found!",
                errorCode: "user not found",
                statusCode: 400,
            });
        }
        // if (user.isEmailVerified) {
        //     throw HttpError.customError({
        //         message: "User is already verified",
        //         errorCode: "user_already_verified",
        //         statusCode: 400,
        //     });
        // }

        await authResp.deleteOTPById(user.id);

        const otp = await generateOTP();
        await authResp.saveOtp({ userId: user.id, otp, email });
        await sendOTPEmail({ to: user.email, otp });
    };

    forgotPasswordPipeline = async (email: string) => {
        const user = await authResp.findUserByEmail({ email });

        if (!user) {
            throw HttpError.customError({
                message: "User does not exist",
                errorCode: "user_not_found",
                statusCode: 404,
            });
        }

        const del = await authResp.deleteOTPById(user.id);
        const otp = await generateOTP();
        await authResp.saveOtp({ userId: user.id, otp, email });
        // await sendOTPEmail({ to: user.email, otp });
        //delete please just for testing and uncomment above line
        return otp
    };

    googleLoginPipeline = async (token:string) => {

      const payload = jwt.decode(token) as JwtPayload | null;

        if (!payload || !payload.email) {
            throw HttpError.customError({
                message: "Invalid token payload",
                errorCode: "invalid_token",
                statusCode: 400,
            });
        }

        let user = await authResp.findUserByEmail({email:payload.email});

        if (!user) {
            user = await authResp.createGoogleUser({
                name: payload.given_name,
                email: payload.email,
                googleId: token,
                profile_img: payload.picture,
            });
        }

        if (user.role.includes("ADMIN")) {
            throw HttpError.customError({
                message: "Admins cannot login into this portal",
                errorCode: "admin_restricted",
                statusCode: 401,
            });
        }

        if (!user.isVerifiedByAdmin) {
            throw HttpError.customError({
                message: "Account suspended, please contact admin",
                errorCode: "account_suspended",
                statusCode: 401,
            });
        }

        const userPayload = {
            id: user.id,
            email: user.email,
            roles: user.role,
            isVerified: user.isVerifiedByAdmin,
        };

        const jwtToken = await generateToken(userPayload);

        return { user, jwtToken };
    };
}

export default new AuthServices();