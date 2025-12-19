import AuthForm from "~/features/auth/ui/auth-form";
import AuthRouteWrapper from "~/features/auth/ui/auth-route-wrapper";

const Auth = () => {
  return (
    <AuthRouteWrapper>
      <main className="">
        <AuthForm />
      </main>
    </AuthRouteWrapper>
  );
};

export default Auth;
