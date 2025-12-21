import { normalizeAxiosError } from "~/shared/http/";
import { useUsersStore } from "~/entities/user/model";
import { http } from "~/shared/http/";

import type { User } from "~/entities/user/model";
import type { UsersApi } from "~/entities/user/api";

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
