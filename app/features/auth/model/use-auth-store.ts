import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { AuthState, AuthStore } from "~/features/auth/model/types";

const defaultValues: AuthState = {
  authToken: "",
  authError: "",
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      ...defaultValues,
      actions: {
        setAuthToken: (newAuthToken) =>
          set(() => ({ authToken: newAuthToken })),

        setAuthError: (newAuthError) =>
          set(() => ({ authError: newAuthError })),
      },
    }),
    {
      name: "authToken",
      partialize: (state) => ({ authToken: state.authToken }),
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
