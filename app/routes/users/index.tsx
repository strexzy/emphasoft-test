import { SidebarProvider, SidebarTrigger } from "~/shared/ui/";
import { AppSidebar } from "~/widgets/sidebar/";
import { useIsMobile } from "~/shared/hooks/";

import { Outlet } from "react-router";

const index = () => {
  return (
    <SidebarProvider>
      <main className="w-full h-screen flex flex-col md:flex-row">
        <AppSidebar />
        {useIsMobile() && <SidebarTrigger />}
        <Outlet />
      </main>
    </SidebarProvider>
  );
};

export default index;
