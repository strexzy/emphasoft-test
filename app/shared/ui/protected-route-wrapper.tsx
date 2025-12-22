import { type PropsWithChildren, useEffect } from "react";
import { useAuthStore } from "~/features/auth/model/use-auth-store";
import { useNavigate } from "react-router";

const ProtectedRouteWrapper = ({ children }: PropsWithChildren) => {
  const authToken = useAuthStore((state) => state.authToken);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authToken) {
      navigate("/login");
    }
  }, [authToken, navigate]);

  return <>{children}</>;
};

export default ProtectedRouteWrapper;
