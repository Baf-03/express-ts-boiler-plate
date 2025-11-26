import { z } from "zod";
import { passwordField } from "./common.schema";

export const resetPasswordSchema = z.object({
  newPassword: passwordField,
});

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

