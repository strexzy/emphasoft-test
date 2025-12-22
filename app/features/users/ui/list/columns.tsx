import type { User } from "~/entities/user/model";

import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, ArrowUpDown } from "lucide-react";

import { Button } from "~/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/shared/ui/dropdown-menu";

export const columns: ColumnDef<User>[] = [
  {
    accessorKey: "id",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          className="font-bold"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          ID
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const id = row.getValue("id") as string;
      return <div className="text-left">{id}</div>;
    },
  },
  {
    accessorKey: "username",
    header: () => <div className="font-bold">Username</div>,
  },
  {
    accessorKey: "first_name",
    header: () => <div className="font-bold">First name</div>,
    cell: ({ row }) => {
      const firstName = row.getValue("first_name") as string;
      return <div>{firstName ? firstName : "-"}</div>;
    },
  },
  {
    accessorKey: "last_name",
    header: () => <div className="font-bold">Last name</div>,
    cell: ({ row }) => {
      const lastName = row.getValue("first_name") as string;
      return <div>{lastName ? lastName : "-"}</div>;
    },
  },
  {
    accessorKey: "is_active",
    header: () => <div className="font-bold">Active</div>,
    cell: ({ row }) => {
      const isActive = row.getValue("first_name") as boolean;
      return <div>{isActive ? "Yes" : "No"}</div>;
    },
  },
  {
    accessorKey: "last_login",
    header: () => <div className="font-bold">Last login</div>,
    cell: ({ row }) => {
      const lastLogin = row.getValue("last_login") as string | null;
      const formatted = lastLogin ? lastLogin : "-";
      return <div>{formatted}</div>;
    },
  },
  {
    accessorKey: "is_superuser",
    header: () => <div className="font-bold">Supersuer</div>,
    cell: ({ row }) => {
      const superuser = row.getValue("first_name") as boolean;
      return <div>{superuser ? "Yes" : "No"}</div>;
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const user = row.original;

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
            <DropdownMenuItem>Edit user</DropdownMenuItem>
            <DropdownMenuItem>Delete user</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
