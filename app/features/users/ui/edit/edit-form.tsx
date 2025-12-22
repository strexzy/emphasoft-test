import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { patchUser } from "~/entities/user";
import { useUserStore } from "~/entities/user/model/use-user-store";
import { editSchema } from "~/features/users/";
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

const EditForm = () => {
  const { user, userError } = useUserStore((state) => state);

  const defaultValues = user
    ? {
        username: user.username,
        first_name: user.first_name,
        last_name: user.last_name,
      }
    : { username: "", first_name: "", last_name: "" };

  const form = useForm<z.infer<typeof editSchema>>({
    resolver: zodResolver(editSchema),
    defaultValues: defaultValues,
  });

  const onSubmit = ({
    username,
    first_name,
    last_name,
  }: z.infer<typeof editSchema>) => {
    if (user) {
      const data = {
        userId: user.id,
        updatedFields: {
          username,
          first_name,
          last_name,
        },
      };

      patchUser(data);
      toast("User edited successfully!");
    }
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
        {userError && <FormMessage>{userError}</FormMessage>}
        <Button className="w-full xl:text-xl">Save changes</Button>
      </form>
    </Form>
  );
};

export default EditForm;
