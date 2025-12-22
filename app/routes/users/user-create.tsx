import CreateForm from "~/features/users/ui/create/create-form";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/shared/ui/";

const UserCreate = () => {
  return (
    <div className="w-full h-full flex flex-col-reverse md:flex-row lg:flex-row xl:flex-row justify-center items-center gap-5">
      <Card className="w-full max-w-75 md:max-w-150 xl:max-w-180">
        <CardHeader>
          <CardTitle className="text-xl md:text-3xl lg:text-4xl xl:text-5xl text-center">
            Create user
          </CardTitle>
          <CardDescription className="text-center xl:text-xl">
            Fill the fields, then submit the form
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CreateForm />
        </CardContent>
      </Card>
    </div>
  );
};

export default UserCreate;
