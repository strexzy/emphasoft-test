import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { UserState, UserStore } from "./types";

const defaultValues: UserState = {
  userList: [],
  userError: "",
};

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      ...defaultValues,
      actions: {
        setUserList: (newUserList) => set(() => ({ userList: newUserList })),

        setUserError: (newUserError) =>
          set(() => ({ userError: newUserError })),
      },
    }),
    {
      name: "userList",
      partialize: (state) => ({ userList: state.userList }),
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
