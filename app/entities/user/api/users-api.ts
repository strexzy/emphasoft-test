import { normalizeAxiosError } from "~/shared/middleware";
import { useUsersStore } from "~/entities/user";
import { http } from "~/shared/middleware";

import type { User } from "~/entities/user";
import type { UsersApi } from "~/entities/user";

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
