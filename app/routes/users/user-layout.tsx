import { Outlet } from "react-router";
import { useIsMobile } from "~/shared/hooks/";
import {
  ProtectedRouteWrapper,
  SidebarProvider,
  SidebarTrigger,
} from "~/shared/ui/";
import { Toaster } from "~/shared/ui/sonner";
import { AppSidebar } from "~/widgets/sidebar/";

const UserLayout = () => {
  return (
    <ProtectedRouteWrapper>
      <SidebarProvider>
        <main className="w-full h-screen flex flex-col md:flex-row">
          <AppSidebar />
          {useIsMobile() && <SidebarTrigger />}
          <Toaster />
          <Outlet />
        </main>
      </SidebarProvider>
    </ProtectedRouteWrapper>
  );
};

export default UserLayout;
