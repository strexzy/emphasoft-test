import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { UsersState, UsersStore } from "~/entities/user";

const defaultValues: UsersState = {
  usersList: undefined,
  usersError: "",
};

export const useUsersStore = create<UsersStore>()(
  persist(
    (set) => ({
      ...defaultValues,
      actions: {
        setUsersList: (newUsersList) =>
          set(() => ({ usersList: newUsersList })),

        setUsersError: (newUsersError) =>
          set(() => ({ usersError: newUsersError })),
      },
    }),
    {
      name: "usersList",
      partialize: (state) => ({ usersList: state.usersList }),
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
