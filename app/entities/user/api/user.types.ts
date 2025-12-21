import type {
  ID,
  User,
  Username,
  FirstName,
  LastName,
  Password,
  IsActive,
} from "~/entities/user/model";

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

export interface UserApi {
  getUser: (userId: ID) => Promise<void>;
  createUser: (data: UserCreateCredentials) => Promise<void>;
  patchUser: (data: UserPatchCredentials) => Promise<void>;
  deleteUser: (userId: ID) => Promise<string>;
}
