import { z } from "zod";
import { emailField, passwordField, fullNameField } from "./common.schema";

export const signupSchema = z.object({
  email: emailField,
  fullName: fullNameField,
  password: passwordField,
});

export type SignupInput = z.infer<typeof signupSchema>;

