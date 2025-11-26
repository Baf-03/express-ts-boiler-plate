import nodemailer from "nodemailer";
import { HttpError } from "./http-error.helper";

// Email transporter configuration
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

interface SendEmailOptions {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}

/**
 * Send email using configured transporter
 */
export async function sendEmail(options: SendEmailOptions): Promise<void> {
  try {
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      ...options,
    });
  } catch (error) {
    console.error("Error sending email:", error);
    throw HttpError.customError({
      message: "Failed to send email",
      errorCode: "email_error",
      statusCode: 500,
    });
  }
}

/**
 * Send OTP email
 */
export async function sendOTPEmail({ to, otp }: { to: string; otp: number }): Promise<void> {
  await sendEmail({
    to,
    subject: "Your OTP Code",
    text: `Your OTP code is ${otp}. It will expire in 10 minutes.`,
  });
}

// ==================== Email Templates ====================

/**
 * Sign up OTP email template
 */
export function getSignUpHtml(fullName: string, otp: string): string {
  return `
    <div style="font-family: Helvetica,Arial,sans-serif;min-width:1000px;overflow:auto;line-height:2">
      <div style="margin:50px auto;width:70%;padding:20px 0">
        <div style="border-bottom:1px solid #eee">
          <a href="" style="font-size:1.4em;color: #00466a;text-decoration:none;font-weight:600">Grabby</a>
        </div>
        <p style="font-size:1.1em">Hi, ${fullName}</p>
        <p>Thank you for Joining 4Ways. Use the following OTP to complete your Sign Up procedures. OTP is valid for 15 minutes</p>
        <h2 style="background: #00466a;margin: 0 auto;width: max-content;padding: 0 10px;color: #fff;border-radius: 4px;">${otp}</h2>
        <p style="font-size:0.9em;">Regards,<br />4Ways</p>
        <hr style="border:none;border-top:1px solid #eee" />
        <div style="float:right;padding:8px 0;color:#aaa;font-size:0.8em;line-height:1;font-weight:300">
          <p>4Ways</p>
        </div>
      </div>
    </div>
  `;
}

/**
 * Email verification OTP template
 */
export function getEmailVerificationHtml(fullName: string, otp: string): string {
  return `
    <div style="font-family: Helvetica, Arial, sans-serif; min-width: 1000px; overflow: auto; line-height: 1.6;">
      <div style="margin: 50px auto; width: 70%; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <div style="border-bottom: 2px solid #00466a; padding-bottom: 10px; margin-bottom: 20px;">
          <a href="" style="font-size: 1.6em; color: #00466a; text-decoration: none; font-weight: bold;">Graby App</a>
        </div>
        <p style="font-size: 1.2em; margin-bottom: 20px;">Dear ${fullName},</p>
        <p style="font-size: 1.1em; margin-bottom: 20px;">Thank you for your interest in logging into 4Ways. To proceed, please verify your email address by using the OTP (One-Time Password) provided below. This step is necessary to complete your login process.</p>
        <h2 style="background: #00466a; color: #fff; padding: 15px; border-radius: 4px; text-align: center; font-size: 1.5em; margin: 0;">
          ${otp}
        </h2>
        <p style="font-size: 1em; margin-top: 20px;">Please note that this OTP is valid for 15 minutes. If you did not attempt to log in, you may disregard this email.</p>
        <p style="font-size: 1em; margin-top: 20px;">If you have any questions or need further assistance, feel free to contact our support team.</p>
        <p style="font-size: 1em; margin-top: 20px;">Best regards,<br />The Graby Team</p>
        <hr style="border: none; border-top: 1px solid #ddd; margin-top: 20px;" />
        <div style="float: right; padding: 8px 0; color: #aaa; font-size: 0.9em;">
          <p>4Ways App</p>
        </div>
      </div>
    </div>
  `;
}

