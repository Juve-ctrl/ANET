"use client";

import { create } from "zustand";

import { anetHospitalHierarchy } from "@/constants";
import type { Unit, UUID } from "@/types";

type UnitState = {
  units: Unit[];
  selectedUnitId: UUID | null;
  setUnits: (units: Unit[]) => void;
  selectUnit: (unitId: UUID | null) => void;
  selectedUnit: () => Unit | null;
};

export const useUnitStore = create<UnitState>((set, get) => ({
  units: anetHospitalHierarchy.units,
  selectedUnitId: null,
  setUnits: (units) => set({ units }),
  selectUnit: (selectedUnitId) => set({ selectedUnitId }),
  selectedUnit: () => get().units.find((unit) => unit.id === get().selectedUnitId) ?? null,
}));
