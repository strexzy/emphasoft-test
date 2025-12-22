import { Outlet } from "react-router";
import { AuthRouteWrapper } from "~/shared/ui/";

const AuthLayout = () => {
  return (
    <AuthRouteWrapper>
      <main className="w-full h-screen flex flex-col justify-center items-center gap-10">
        <h1 className="max-w-75 md:max-w-150 xl:max-w-200 font-bold text-5xl xl:text-6xl text-center">
          EMPHASOFT TEST TASK
        </h1>
        <Outlet />
      </main>
    </AuthRouteWrapper>
  );
};

export default AuthLayout;
