import { Sidebar } from "~/shared/ui/";
import { AppSidebarContent, AppSidebarFooter } from "~/widgets/sidebar/";

const AppSidebar = () => {
  return (
    <Sidebar>
      <AppSidebarContent />
      <AppSidebarFooter />
    </Sidebar>
  );
};

export default AppSidebar;
