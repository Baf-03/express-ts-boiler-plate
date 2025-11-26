import * as jwt from "jsonwebtoken";
import * as bcrypt from "bcrypt";
import { appConfig } from "../../config/app_config";

const SALT_ROUNDS = 10;
const TOKEN_EXPIRY = "30d";

/**
 * Encrypt a plain text password
 */
export async function encryptPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return bcrypt.hash(password, salt);
}

/**
 * Compare plain text password with hashed password
 */
export async function comparePassword(password: string, hashPassword: string | null): Promise<boolean> {
  if (!hashPassword) {
    return false;
  }
  return bcrypt.compare(password, hashPassword);
}

/**
 * Generate JWT token with payload
 */
export function generateToken(payload: object): string {
  return jwt.sign(payload, appConfig.jwtSecret, { expiresIn: TOKEN_EXPIRY });
}

/**
 * Verify and decode JWT token
 */
export function decryptToken(token: string): jwt.JwtPayload | string | null {
  try {
    return jwt.verify(token, appConfig.jwtSecret);
  } catch {
    return null;
  }
}

// Legacy exports for backward compatibility
export const encryptpass = encryptPassword;
export const comparepassword = comparePassword;

