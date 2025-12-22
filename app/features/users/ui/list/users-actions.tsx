import { MoreHorizontal } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import type { User } from "~/entities/user";
import { deleteUser, getUsers } from "~/entities/user";
import { useUserStore } from "~/entities/user/model/use-user-store";
import { Button } from "~/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/shared/ui/dropdown-menu";

interface UserActionsProps {
  user: User;
}

const UserActions = ({ user }: UserActionsProps) => {
  const actions = useUserStore((state) => state.actions);
  const navigate = useNavigate();

  const handleEdit = (): void => {
    actions.setUser(user);
    navigate("/user-edit");
  };

  const handleDelete = (): void => {
    deleteUser(user.id).then(getUsers);

    toast("User was deleted successfully!");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuItem
          onClick={() => navigator.clipboard.writeText(String(user.id))}
        >
          Copy user ID
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleEdit}>Edit user</DropdownMenuItem>
        <DropdownMenuItem onClick={handleDelete}>Delete user</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserActions;
