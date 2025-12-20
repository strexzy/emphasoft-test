import { normalizeAxiosError } from "~/shared/http/";
import { useUserStore } from "~/entities/user/model";
import { http } from "~/shared/http/";

import type { User } from "~/entities/user/model";

const { actions } = useUserStore.getState();

async function getUsers(): Promise<void> {
  try {
    const response = await http.get<User[]>("/users/");
    actions.setUserList(response.data);
    console.log(response.data);
    actions.setUserError("");
  } catch (error) {
    const { message } = normalizeAxiosError(error);
    actions.setUserError(message);
  }
}

const userApi = {
  getUsers,
};

export default userApi;
