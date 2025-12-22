import type {
  ID,
  User,
  UserCreateCredentials,
  UserPatchCredentials,
} from "~/entities/user";
import { useUserStore } from "~/entities/user/model/use-user-store";
import { http, normalizeAxiosError } from "~/shared/middleware";

const { actions } = useUserStore.getState();

export async function getUser(userId: ID): Promise<void> {
  try {
    const response = await http.get<User>(`/users/${userId}`);
    actions.setUser(response.data);
    actions.setUserError("");
  } catch (error) {
    const { message } = normalizeAxiosError(error);
    actions.setUserError(message);
  }
}

export async function createUser(
  userData: UserCreateCredentials,
): Promise<void> {
  try {
    const response = await http.post<User>("/users/", userData);
    actions.setUser(response.data);
    actions.setUserError("");
  } catch (error) {
    const { message } = normalizeAxiosError(error);
    actions.setUserError(message);
  }
}

export async function patchUser({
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

export async function deleteUser(userId: ID): Promise<string> {
  try {
    await http.delete<void>(`/users/${userId}`);
    return "Deleted successfully!";
  } catch (error) {
    const { message } = normalizeAxiosError(error);
    actions.setUserError(message);
    throw Error(message);
  }
}
