import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { createUser, getUsers, useUserStore } from "~/entities/user";
import { createSchema } from "~/features/users/";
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

const CreateForm = () => {
  const userError = useUserStore((state) => state.userError);
  const form = useForm<z.infer<typeof createSchema>>({
    resolver: zodResolver(createSchema),
    defaultValues: {
      username: "",
      first_name: "",
      last_name: "",
      password: "",
      is_active: true,
    },
  });

  const onSubmit = (data: z.infer<typeof createSchema>) => {
    createUser(data);
    getUsers();

    toast("User created successfully!");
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
          name="first_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="xl:text-xl" htmlFor="first_name">
                First name
              </FormLabel>
              <FormControl>
                <Input
                  className="xl:text-xl"
                  type="text"
                  placeholder="Lorem"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="last_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="xl:text-xl" htmlFor="last_name">
                Last name
              </FormLabel>
              <FormControl>
                <Input
                  className="xl:text-xl"
                  type="text"
                  placeholder="Ipsum"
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
            </FormItem>
          )}
        />
        {userError && <FormMessage>{userError}</FormMessage>}
        <Button className="w-full xl:text-xl">Create user</Button>
      </form>
    </Form>
  );
};

export default CreateForm;
