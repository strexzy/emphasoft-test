import { AuthForm } from "~/features/auth/";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/shared/ui/";

const AuthLogin = () => {
  return (
    <Card className="w-full max-w-75 md:max-w-150 xl:max-w-180">
      <CardHeader>
        <CardTitle className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-center">
          Login
        </CardTitle>
        <CardDescription className="text-center xl:text-xl">
          Login to your account to start using the service!
        </CardDescription>
      </CardHeader>
      <CardContent>
        <AuthForm />
      </CardContent>
      <CardFooter></CardFooter>
    </Card>
  );
};

export default AuthLogin;
