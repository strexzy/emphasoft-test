import { z } from "zod";

const loginSchema = z.object({
  username: z
    .string()
    .regex(
      /^[\w.@+-]+$/,
      "Username can only contain letters, digits, @, ., +, -, _",
    )
    .max(150, "Username cannot be longer than 150 characters")
    .min(1, "Username is required"),
  password: z
    .string()
    .regex(
      /^(?=.*[A-Z])(?=.*\d).{8,}$/,
      "Password must contain at least one uppercase letter, one digit, and be at least 8 characters long",
    )
    .max(128, "Password cannot be longer than 128 characters")
    .min(8, "Password must be at least 8 characters long"),
});

export default loginSchema;
