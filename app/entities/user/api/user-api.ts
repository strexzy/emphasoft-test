import { normalizeAxiosError } from "~/shared/middleware";
import { useUserStore } from "~/entities/user";
import { http } from "~/shared/middleware";

import type { ID, User } from "~/entities/user";
import type {
  UserCreateCredentials,
  UserPatchCredentials,
  UserApi,
} from "~/entities/user";

const { actions } = useUserStore.getState();

async function getUser(userId: ID): Promise<void> {
  try {
    const response = await http.get<User>(`/users/${userId}`);
    actions.setUser(response.data);
    actions.setUserError("");
  } catch (error) {
    const { message } = normalizeAxiosError(error);
    actions.setUserError(message);
  }
}

async function createUser(userData: UserCreateCredentials): Promise<void> {
  try {
    const response = await http.post<User>("/users/", userData);
    actions.setUser(response.data);
    actions.setUserError("");
  } catch (error) {
    const { message } = normalizeAxiosError(error);
    actions.setUserError(message);
  }
}

async function patchUser({
  userId,
  updatedFields,
}: UserPatchCredentials): Promise<void> {
  try {
    const response = await http.patch<User>(`/users/${userId}`, updatedFields);
    actions.setUser(response.data);
    actions.setUserError("");
  } catch (error) {
    const { message } = normalizeAxiosError(error);
    actions.setUserError(message);
  }
}

async function deleteUser(userId: ID): Promise<string> {
  try {
    const response = await http.delete<void>(`/users/${userId}`);
    return "Deleted successfully!";
  } catch (error) {
    const { message } = normalizeAxiosError(error);
    actions.setUserError(message);
    throw Error(message);
  }
}

const userApi: UserApi = {
  getUser,
  createUser,
  patchUser,
  deleteUser,
};

export default userApi;
