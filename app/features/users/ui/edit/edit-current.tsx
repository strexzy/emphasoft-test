import { useUserStore } from "~/entities/user";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Spinner,
} from "~/shared/ui/";

const EditCurrent = () => {
  const user = useUserStore((state) => state.user);

  if (!user) return <Spinner />;

  return (
    <Card className="w-full max-w-75 md:max-w-1/4 lg:max-w-1/4">
      <CardHeader>
        <CardTitle className="w-full text-center">
          Current user's values
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col justify-center items-center gap-2">
        <div className="flex flex-col gap-1">
          <CardDescription>User ID</CardDescription>
          <CardTitle>{user.id}</CardTitle>
        </div>
        <div className="flex flex-col gap-1">
          <CardDescription>Username</CardDescription>
          <CardTitle>{user.username}</CardTitle>
        </div>
        <div className="flex flex-col gap-1">
          <CardDescription>First name</CardDescription>
          <CardTitle>{user.first_name}</CardTitle>
        </div>
        <div className="flex flex-col gap-1">
          <CardDescription>Last name</CardDescription>
          <CardTitle>{user.last_name}</CardTitle>
        </div>
      </CardContent>
    </Card>
  );
};

export default EditCurrent;
