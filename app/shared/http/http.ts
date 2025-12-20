import { useAuthStore } from "~/features/auth/model";

import axios from "axios";

export const http = axios.create({
  baseURL: "https://test-assignment.emphasoft.com/api/v1/",
});

http.interceptors.request.use((config) => {
  const authToken = useAuthStore.getState().authToken;
  if (authToken && config.headers)
    config.headers.Authorization = `Token ${authToken}`;
  return config;
});
