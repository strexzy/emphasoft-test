import { z } from "zod";

export const createSchema = z.object({
  username: z
    .string()
    .max(150, "Username cannot be longer than 150 characters")
    .min(1, "Username is required")
    .regex(
      /^[\w.@+-]+$/,
      "Username can only contain letters, digits, @, ., +, -, _",
    ),
  first_name: z
    .string()
    .max(150, "First name cannot be longer than 150 characters")
    .optional(),
  last_name: z
    .string()
    .max(150, "Last name cannot be longer than 150 characters")
    .optional(),
  password: z
    .string()
    .regex(
      /^(?=.*[A-Z])(?=.*\d).{8,}$/,
      "Password must contain at least one uppercase letter, one digit, and be at least 8 characters long",
    )
    .max(128, "Password cannot be longer than 128 characters")
    .min(8, "Password must be at least 8 characters long"),
  is_active: z.boolean(),
});

export default createSchema;
