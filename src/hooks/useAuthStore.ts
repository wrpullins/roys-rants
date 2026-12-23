import { create } from "zustand";
import type { User } from "../types";
import { jwtDecode } from "jwt-decode";

type AuthState = {
  authenticated: boolean;
  token: NullOr<string>;
  user: NullOr<User>;
  setToken: (token: string) => void;
};

const signedOut = { authenticated: false, token: null, user: null };

export const hasActiveSession = ({ authenticated, token, user }: AuthState) =>
  authenticated && !!token && !!user && user.exp * 1000 > Date.now();

let expiryTimer: ReturnType<typeof setTimeout>;

export const useAuthStore = create<AuthState>((set) => ({
  ...signedOut,
  setToken: (token) => {
    const user = jwtDecode<User>(token);
    const remaining = user.exp * 1000 - Date.now();
    clearTimeout(expiryTimer);
    if (!(remaining > 0)) return set(signedOut);

    expiryTimer = setTimeout(() => set(signedOut), remaining);
    set({ authenticated: true, token, user });
  },
}));
