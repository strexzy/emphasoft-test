export type AuthToken = string;
export type AuthError = string;

export interface AuthState {
  authToken: AuthToken;
  authError: AuthError;
}

export interface AuthActions {
  setAuthToken: (newAuthToken: AuthToken) => void;
  setAuthError: (newAuthError: AuthError) => void;
}

export interface AuthStore extends AuthState {
  actions: AuthActions;
}
