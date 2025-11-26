import { User } from "@prisma/client";

export interface RegisterData {
  email: string;
  fullName: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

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

export interface AuthResponse {
  user: User;
  token: string;
}

export interface OtpVerifyData {
  email: string;
  otp: number;
}

