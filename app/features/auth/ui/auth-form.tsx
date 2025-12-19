import { Button } from "~/shared/ui/button";
import { Input } from "~/shared/ui/input";
import {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormField,
  FormMessage,
} from "~/shared/ui/form";
import { useForm } from "react-hook-form";
import authApi from "~/features/auth/api/api";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthStore } from "../model/use-auth-store";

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

const AuthForm = () => {
  const { login } = authApi;

  const { authError } = useAuthStore((state) => state);

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  const onSubmit = ({ username, password }: z.infer<typeof loginSchema>) => {
    login({ username, password });
  };

  return (
    <Form {...form}>
      <form
        className="flex flex-col gap-5"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="username">Username</FormLabel>
              <FormControl>
                <Input type="text" placeholder="user" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="password">Password</FormLabel>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
              <FormMessage />
              {authError && <FormMessage>{authError}</FormMessage>}
            </FormItem>
          )}
        />
        <Button className="w-full">Sign in</Button>
      </form>
    </Form>
  );
};

export default AuthForm;
