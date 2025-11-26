import { z } from "zod";
import { emailField, otpField } from "./common.schema";

export const verifyOtpSchema = z.object({
  email: emailField,
  otp: otpField,
});

export const emailSchema = z.object({
  email: emailField,
});

export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
export type EmailInput = z.infer<typeof emailSchema>;

