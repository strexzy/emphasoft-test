import type { User } from "~/entities/user/model";

export type UsersError = string;

export interface UsersState {
  usersList: User[] | undefined;
  usersError: UsersError;
}

export interface UsersActions {
  setUsersList: (newUsersList: User[]) => void;
  setUsersError: (newUsersError: UsersError) => void;
}

export interface UsersStore extends UsersState {
  actions: UsersActions;
}
