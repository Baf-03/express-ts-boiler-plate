


import { asyncHandler, generateOTP, HttpError, sendOTPEmail, sendResponse } from "../../../imports";
import authServices, { RegisterData } from "../services/auth.services"
import { Request, Response } from "../../../imports";
import { prisma } from "../../../imports"
import authResp from "../repos/auth.repos"

interface SignupTransactionData extends RegisterData {
    stripeCustomerId: string;
}

class AuthTransactions {
    
    signupTransaction = async ({ email, fullName, password,stripeCustomerId }: SignupTransactionData):Promise<any> => {
        
           return await prisma.$transaction(async (tx) => {
                console.log("1. Starting transaction...");

                const user = await tx.user.create({
                    data: { email, fullName, password,stripeCustomerId }
                });
                console.log("2. User created (staged):", user.id);

                const otp = await generateOTP();
                console.log("3. Otp generated (staged):", user.id);
                
                await tx.userVerification.create({
                    data: {
                        userId: user.id,
                        resetOtp: otp,
                        email,
                        expires: new Date(Date.now() + 10 * 60 * 1000)
                    }
                })
                console.log("4. Otp created (staged):", user.id);
                console.log("orrppp",otp)
                //for testing please remove
                return {otp}
                // await sendOTPEmail({ to: email, otp })
        })
    }
}



export default new AuthTransactions()