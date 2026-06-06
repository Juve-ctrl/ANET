"use client";

import { create } from "zustand";

import type { AuthSession, AuthTokens, User } from "@/types";

type AuthStatus = "idle" | "authenticating" | "authenticated" | "unauthenticated";

type AuthState = {
  status: AuthStatus;
  user: User | null;
  tokens: AuthTokens | null;
  session: AuthSession | null;
  setAuthenticating: () => void;
  setSession: (session: AuthSession) => void;
  updateTokens: (tokens: AuthTokens) => void;
  clearSession: () => void;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  status: "idle",
  user: null,
  tokens: null,
  session: null,
  setAuthenticating: () => set({ status: "authenticating" }),
  setSession: (session) =>
    set({
      status: "authenticated",
      user: session.user,
      tokens: session.tokens,
      session,
    }),
  updateTokens: (tokens) => {
    const session = get().session;

    set({
      tokens,
      session: session ? { ...session, tokens } : session,
    });
  },
  clearSession: () =>
    set({
      status: "unauthenticated",
      user: null,
      tokens: null,
      session: null,
    }),
}));
