import { isAxiosError } from "axios";

export type NormalizedError = {
  message: string;
  status?: number;
  code?: string;
  details?: unknown;
};

export const normalizeAxiosError = (error: unknown): NormalizedError => {
  if (isAxiosError(error)) {
    const status = error.response?.status;
    const data = error.response?.data;
    const message =
      typeof data?.message === "string"
        ? data.message
        : typeof error.message === "string"
          ? error.message
          : "Unknown error, try again later...";
    return { message, status, details: data, code: data?.code };
  }

  return {
    message: (error as Error)?.message ?? "Unknown error, try again later...",
    details: error,
  };
};
