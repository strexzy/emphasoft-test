import axios from "axios";
import type { AuthCredentials, AuthToken } from "~/features/auth";
import { useAuthStore } from "~/features/auth/model/use-auth-store";
import { normalizeAxiosError } from "~/shared/middleware";

const { actions } = useAuthStore.getState();

export async function login({
  username,
  password,
}: AuthCredentials): Promise<void> {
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

export function logout(): void {
  actions.setAuthToken("");
}
