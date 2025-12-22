import type { User, UsersApi } from "~/entities/user";
import { useUsersStore } from "~/entities/user";
import { http, normalizeAxiosError } from "~/shared/middleware";

const { actions } = useUsersStore.getState();

async function getUsers(): Promise<void> {
  try {
    const response = await http.get<User[]>("/users/");
    actions.setUsersList(response.data);
    actions.setUsersError("");
  } catch (error) {
    const { message } = normalizeAxiosError(error);
    actions.setUsersError(message);
  }
}

const usersApi: UsersApi = {
  getUsers,
};

export default usersApi;
