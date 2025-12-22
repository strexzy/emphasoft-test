import type { User } from "~/entities/user";
import { useUsersStore } from "~/entities/user/model/use-users-store";
import { http, normalizeAxiosError } from "~/shared/middleware";

const { actions } = useUsersStore.getState();

export async function getUsers(): Promise<void> {
  try {
    const response = await http.get<User[]>("users/");
    actions.setUsersList(response.data);
    actions.setUsersError("");
  } catch (error) {
    const { message } = normalizeAxiosError(error);
    actions.setUsersError(message);
  }
}
