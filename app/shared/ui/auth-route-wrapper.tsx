import { type PropsWithChildren, useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuthStore } from "~/features/auth";

const AuthRouteWrapper = ({ children }: PropsWithChildren) => {
  const authToken = useAuthStore((state) => state.authToken);

  const navigate = useNavigate();

  useEffect(() => {
    if (authToken) navigate("/", { replace: true });
  }, [authToken, navigate]);

  return <>{children}</>;
};

export default AuthRouteWrapper;
