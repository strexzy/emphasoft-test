import { z } from "zod";

export const editSchema = z.object({
  username: z
    .string()
    .max(150, "Username cannot be longer than 150 characters")
    .min(1, "Username is required")
    .regex(
      /^[\w.@+-]+$/,
      "Username can only contain letters, digits, @, ., +, -, _",
    )
    .optional(),
  first_name: z
    .string()
    .max(150, "First name cannot be longer than 150 characters")
    .optional(),
  last_name: z
    .string()
    .max(150, "Last name cannot be longer than 150 characters")
    .optional(),
});

export default editSchema;
