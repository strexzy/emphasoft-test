import ListCard from "~/features/users/ui/list/list-card";

const UserList = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center gap-3">
      <h1 className="w-full text-center text-2xl font-bold">Users dashboard</h1>
      <ListCard />
    </div>
  );
};

export default UserList;
