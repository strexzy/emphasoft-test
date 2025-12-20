import { AuthForm } from "~/features/auth/ui/";
import { AuthRouteWrapper } from "~/features/auth/shared/lib/";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/shared/ui/";

const Auth = () => {
  return (
    <AuthRouteWrapper>
      <main className="w-full h-screen flex flex-col justify-center items-center gap-10">
        <h1 className="max-w-75 md:max-w-150 xl:max-w-200 font-bold text-5xl xl:text-6xl text-center">
          EMPHASOFT TEST TASK
        </h1>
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
      </main>
    </AuthRouteWrapper>
  );
};

export default Auth;
