import { UsersTable } from "./users-table-desktop";
import { columns } from "./columns";
import type { User } from "~/entities/user/model";

const data = [
  {
    id: 1,
    username: "test_super",
    first_name: "",
    last_name: "",
    is_active: true,
    last_login: null,
    is_superuser: true,
  },
  {
    id: 689,
    username: "GARLEOKA228",
    first_name: "TOha",
    last_name: "IMba",
    is_active: true,
    last_login: null,
    is_superuser: false,
  },
  {
    id: 691,
    username: "Test",
    first_name: "Teeest",
    last_name: "Teest",
    is_active: true,
    last_login: null,
    is_superuser: false,
  },
  {
    id: 716,
    username: "12",
    first_name: "12",
    last_name: "12",
    is_active: true,
    last_login: null,
    is_superuser: false,
  },
  {
    id: 717,
    username: "alli",
    first_name: "alli",
    last_name: "alli",
    is_active: true,
    last_login: null,
    is_superuser: false,
  },
  {
    id: 719,
    username: "tesa",
    first_name: "hrthrt",
    last_name: "hrthert",
    is_active: true,
    last_login: null,
    is_superuser: false,
  },
  {
    id: 720,
    username: "13",
    first_name: "shsh",
    last_name: "",
    is_active: false,
    last_login: null,
    is_superuser: false,
  },
  {
    id: 730,
    username: "tomas",
    first_name: "tomas",
    last_name: "edison",
    is_active: true,
    last_login: null,
    is_superuser: false,
  },
  {
    id: 731,
    username: "EdiOne",
    first_name: "Ed",
    last_name: "Sheeran",
    is_active: true,
    last_login: null,
    is_superuser: false,
  },
  {
    id: 735,
    username: "privet",
    first_name: "1",
    last_name: "2",
    is_active: true,
    last_login: null,
    is_superuser: false,
  },
  {
    id: 736,
    username: "Andrew_Jackson",
    first_name: "Andrew",
    last_name: "Jackson23",
    is_active: true,
    last_login: null,
    is_superuser: false,
  },
  {
    id: 739,
    username: "Vovik",
    first_name: "Nikola",
    last_name: "Nidvora",
    is_active: true,
    last_login: null,
    is_superuser: false,
  },
  {
    id: 740,
    username: "NZR8d2P+kYpjo-s",
    first_name: "string",
    last_name: "string",
    is_active: true,
    last_login: null,
    is_superuser: false,
  },
  {
    id: 741,
    username: "jlPgKevON5pu",
    first_name: "first",
    last_name: "last",
    is_active: true,
    last_login: null,
    is_superuser: false,
  },
];

const ListCard = () => {
  return (
    <div>
      <UsersTable<User, any> columns={columns} data={data} />
    </div>
  );
};

export default ListCard;
