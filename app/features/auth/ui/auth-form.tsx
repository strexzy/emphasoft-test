import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { authApi, loginSchema, useAuthStore } from "~/features/auth";
import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
} from "~/shared/ui/";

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
        className="flex flex-col gap-5 xl:gap-10"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="xl:text-xl" htmlFor="username">
                Username
              </FormLabel>
              <FormControl>
                <Input
                  className="xl:text-xl"
                  type="text"
                  placeholder="user"
                  {...field}
                />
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
              <FormLabel className="xl:text-xl" htmlFor="password">
                Password
              </FormLabel>
              <FormControl>
                <Input className="xl:text-xl" type="password" {...field} />
              </FormControl>
              <FormMessage />
              {authError && <FormMessage>{authError}</FormMessage>}
            </FormItem>
          )}
        />
        <Button className="w-full xl:text-xl">Sign in</Button>
      </form>
    </Form>
  );
};

export default AuthForm;
