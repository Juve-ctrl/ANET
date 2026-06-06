"use client";

import { create } from "zustand";

import type { ISODateTime } from "@/types";

type SessionState = {
  validating: boolean;
  lastValidatedAt: ISODateTime | null;
  validationError: string | null;
  setValidating: (validating: boolean) => void;
  setValidated: (validatedAt: ISODateTime) => void;
  setValidationError: (error: string) => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  validating: false,
  lastValidatedAt: null,
  validationError: null,
  setValidating: (validating) => set({ validating }),
  setValidated: (lastValidatedAt) => set({ validating: false, lastValidatedAt, validationError: null }),
  setValidationError: (validationError) => set({ validating: false, validationError }),
}));
