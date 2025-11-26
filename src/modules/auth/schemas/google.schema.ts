import { z } from "zod";
import { tokenField } from "./common.schema";

export const googleLoginSchema = z.object({
  token: tokenField,
});

export type GoogleLoginInput = z.infer<typeof googleLoginSchema>;

