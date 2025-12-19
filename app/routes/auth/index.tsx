import AuthForm from "~/features/auth/ui/auth-form";
import AuthRouteWrapper from "~/features/auth/ui/auth-route-wrapper";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/shared/ui/card";

const Auth = () => {
  return (
    <AuthRouteWrapper>
      <main className="w-full h-screen flex flex-col justify-center items-center gap-10">
        <h1 className="max-w-75 md:max-w-150 font-bold text-5xl text-center">
          EMPHASOFT TEST TASK
        </h1>
        <Card className="w-full max-w-75 md:max-w-150">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Login</CardTitle>
            <CardDescription className="text-center">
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
