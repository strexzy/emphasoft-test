export interface AuthCredentials {
  username: string;
  password: string;
}

export type AuthToken = string;

export interface Api {
  login: () => Promise<void>;
  getToken: () => void;
}
