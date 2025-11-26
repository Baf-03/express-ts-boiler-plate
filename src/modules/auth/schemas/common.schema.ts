import { z } from "zod";

// ============================================
// Reusable Field Schemas
// ============================================

export const emailField = z
  .string({ error: "Email is required" })
  .email("Invalid email format")
  .transform((v) => v.toLowerCase().trim());

export const passwordField = z
  .string({ error: "Password is required" })
  .min(6, "Password must be at least 6 characters")
  .max(100, "Password must be less than 100 characters");

export const fullNameField = z
  .string({ error: "Full name is required" })
  .min(2, "Full name must be at least 2 characters")
  .max(100, "Full name must be less than 100 characters")
  .transform((v) => v.trim());

export const otpField = z
  .union([z.string(), z.number()])
  .transform((v) => (typeof v === "string" ? parseInt(v, 10) : v))
  .refine((v) => !isNaN(v) && v >= 100000 && v <= 999999, {
    message: "OTP must be a 6-digit number",
  });

export const tokenField = z
  .string({ error: "Token is required" })
  .min(1, "Token is required");

