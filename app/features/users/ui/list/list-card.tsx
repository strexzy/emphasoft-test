import type { User } from "~/entities/user";
import { columns } from "./columns";
import { UsersTable } from "./users-table";

interface ListCardProps {
  data: User[];
}

const ListCard = ({ data }: ListCardProps) => {
  return (
    <div>
      <UsersTable columns={columns} data={data} />
    </div>
  );
};

export default ListCard;
