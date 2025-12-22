import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { UserState, UserStore } from "~/entities/user";

const defaultValues: UserState = {
  user: undefined,
  userError: "",
};

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      ...defaultValues,
      actions: {
        setUser: (newUser) => set(() => ({ user: newUser })),

        setUserError: (newUserError) =>
          set(() => ({ userError: newUserError })),
      },
    }),
    {
      name: "user",
      partialize: (state) => ({ user: state.user }),
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
