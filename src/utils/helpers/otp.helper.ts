const OTP_MIN = 100000;
const OTP_MAX = 999999;

/**
 * Generate 6-digit OTP
 */
export function generateOTP(): number {
  return Math.floor(OTP_MIN + Math.random() * (OTP_MAX - OTP_MIN + 1));
}

/**
 * Validate OTP format (6 digits)
 */
export function isValidOTP(otp: number | string): boolean {
  const numOtp = typeof otp === "string" ? Number.parseInt(otp, 10) : otp;
  return numOtp >= OTP_MIN && numOtp <= OTP_MAX;
}

