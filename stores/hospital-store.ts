"use client";

import { create } from "zustand";

import { anetHospitalHierarchy } from "@/constants";
import type { Hospital, UUID } from "@/types";

type HospitalState = {
  hospitals: Hospital[];
  selectedHospitalId: UUID | null;
  setHospitals: (hospitals: Hospital[]) => void;
  selectHospital: (hospitalId: UUID | null) => void;
  selectedHospital: () => Hospital | null;
};

export const useHospitalStore = create<HospitalState>((set, get) => ({
  hospitals: anetHospitalHierarchy.hospitals,
  selectedHospitalId: anetHospitalHierarchy.hospitals[0]?.id ?? null,
  setHospitals: (hospitals) => set({ hospitals }),
  selectHospital: (selectedHospitalId) => set({ selectedHospitalId }),
  selectedHospital: () => get().hospitals.find((hospital) => hospital.id === get().selectedHospitalId) ?? null,
}));
