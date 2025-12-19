import { http } from "~/shared/http/http";
import axios from "axios";
import { normalizeAxiosError } from "~/shared/http/errors";
import { useAuthStore } from "../model/use-auth-store";

import type { AuthCredentials, AuthToken } from "./types";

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
