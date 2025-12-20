import { normalizeAxiosError } from "~/shared/http/";
import { useAuthStore } from "~/features/auth/model/";

import type { AuthToken } from "~/features/auth/model/types";
import type { AuthCredentials } from "~/features/auth/api";

import axios from "axios";

const { actions } = useAuthStore.getState();

async function login({ username, password }: AuthCredentials): Promise<void> {
  try {
    const response = await axios.post<{ token: AuthToken }>(
      "https://test-assignment.emphasoft.com/api/v1/login/",
      {
        username,
        password,
      },
    );
    actions.setAuthToken(response.data.token);
    actions.setAuthError("");
  } catch (error) {
    const { message } = normalizeAxiosError(error);
    actions.setAuthError(message);
  }
}

const authApi = {
  login,
};

export default authApi;
