import type {
  FirstName,
  ID,
  IsActive,
  LastName,
  Password,
  User,
  Username,
} from "~/entities/user";

export interface UserCreateCredentials {
  username: Username;
  first_name?: FirstName;
  last_name?: LastName;
  password: Password;
  is_active: IsActive;
}

export interface UserPatchCredentials {
  userId: ID;
  updatedFields: Partial<User>;
}
