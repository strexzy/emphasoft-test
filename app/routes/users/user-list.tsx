import { useEffect } from "react";
import { getUsers } from "~/entities/user";
import { useUsersStore } from "~/entities/user/model/use-users-store";
import { columns } from "~/features/users/ui/list/columns";
import UsersTable from "~/features/users/ui/list/users-table";
import { Spinner } from "~/shared/ui";

const UserList = () => {
  const usersList = useUsersStore((state) => state.usersList);

  useEffect(() => {
    getUsers();
  }, []);

  if (!usersList) {
    return (
      <div className="w-full h-full flex flex-col justify-center items-center gap-3">
        <h1 className="w-full text-center text-2xl font-bold">
          Users dashboard
        </h1>
        <Spinner />
      </div>
    );
  }

  return (
    <div className="w-full max-h-screen h-full flex flex-col justify-center items-center gap-3">
      <h1 className="w-full text-center text-2xl font-bold">Users dashboard</h1>
      <UsersTable columns={columns} data={usersList} />
    </div>
  );
};

export default UserList;
