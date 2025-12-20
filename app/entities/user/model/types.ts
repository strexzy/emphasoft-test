export type ID = number;
export type Username = string;
export type FirstName = string;
export type LastName = string;
export type Password = string;
export type IsActive = boolean;
export type LastLogin = Date;
export type IsSuperuser = boolean;

export interface User {
  id: ID;
  username: Username;
  first_name?: FirstName;
  last_name?: LastName;
  password: Password;
  is_active: IsActive;
  last_login: Date;
  is_superuser: IsSuperuser;
}

export type UserError = string;

export interface UserState {
  userList: User[] | undefined;
  userError: UserError;
}

export interface UserActions {
  setUserList: (newUserList: User[]) => void;
  setUserError: (newUserError: UserError) => void;
}

export interface UserStore extends UserState {
  actions: UserActions;
}
