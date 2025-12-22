import EditCurrent from "~/features/users/ui/edit/edit-current";

import EditForm from "~/features/users/ui/edit/edit-form";

import {
  Card,
  CardHeader,
  CardContent,
  CardDescription,
  CardTitle,
} from "~/shared/ui/";

const UserEdit = () => {
  return (
    <div className="w-full flex flex-col-reverse md:flex-row lg:flex-row xl:flex-row justify-center items-center gap-5">
      <Card className="w-full max-w-75 md:max-w-150 xl:max-w-180">
        <CardHeader>
          <CardTitle className="text-xl md:text-3xl lg:text-4xl xl:text-5xl text-center">
            Edit user
          </CardTitle>
          <CardDescription className="text-center xl:text-xl">
            Change current values then press submit
          </CardDescription>
        </CardHeader>
        <CardContent>
          <EditForm />
        </CardContent>
      </Card>
      <EditCurrent />
    </div>
  );
};

export default UserEdit;
