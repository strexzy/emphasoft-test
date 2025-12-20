import { useNavigate } from "react-router";
import { useAuthStore } from "~/features/auth/model/";
import { useEffect } from "react";

import type { PropsWithChildren } from "react";

const AuthRouteWrapper = ({ children }: PropsWithChildren) => {
  const authToken = useAuthStore((state) => state.authToken);

  const navigate = useNavigate();

  useEffect(() => {
    if (authToken) navigate("/", { replace: true });
  }, [authToken]);

  return <>{children}</>;
};

export default AuthRouteWrapper;
