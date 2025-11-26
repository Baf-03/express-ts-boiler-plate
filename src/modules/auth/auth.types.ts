import { User } from "@prisma/client";

// ============================================
// Request DTOs
// ============================================

export interface SignupDto {
  email: string;
  fullName: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface VerifyOtpDto {
  email: string;
  otp: number;
}

export interface ForgotPasswordDto {
  email: string;
}

export interface ResetPasswordDto {
  newPassword: string;
}

export interface GoogleLoginDto {
  token: string;
}

// ============================================
// Internal DTOs
// ============================================

export interface CreateUserDto {
  email: string;
  fullName: string;
  password: string;
  stripeCustomerId: string;
}

export interface CreateGoogleUserDto {
  name: string;
  email: string;
  googleId: string;
  profileImg: string;
}

export interface SaveOtpDto {
  userId: number;
  otp: number;
  email: string;
}

// ============================================
// JWT Payloads
// ============================================

export interface JwtPayload {
  id: number;
  email: string;
  roles: string;
  isVerified: boolean;
}

export interface GoogleJwtPayload {
  id: number;
  email: string;
  email_verified: boolean;
  given_name: string;
  picture: string;
}

// ============================================
// Response Types
// ============================================

export interface AuthResponse {
  user: Omit<User, "password">;
  token: string;
}

export interface SignupResponse {
  otp?: number; // Only in development
}

export interface OtpResponse {
  otp?: number; // Only in development
}

// ============================================
// Sanitized User (excludes sensitive fields)
// ============================================

export type SafeUser = Omit<User, "password" | "googleId">;

export function sanitizeUser(user: User): SafeUser {
  const { password, googleId, ...safeUser } = user;
  return safeUser;
}
