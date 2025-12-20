import { AppSidebarContent } from "~/widgets/sidebar/";
import { AppSidebarFooter } from "~/widgets/sidebar/";

import { Sidebar } from "~/shared/ui/";

const AppSidebar = () => {
  return (
    <Sidebar>
      <AppSidebarContent />
      <AppSidebarFooter />
    </Sidebar>
  );
};

export default AppSidebar;
