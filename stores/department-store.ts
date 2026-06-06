"use client";

import { create } from "zustand";

import { anetHospitalHierarchy } from "@/constants";
import type { Department, UUID } from "@/types";

type DepartmentState = {
  departments: Department[];
  selectedDepartmentId: UUID | null;
  setDepartments: (departments: Department[]) => void;
  selectDepartment: (departmentId: UUID | null) => void;
  selectedDepartment: () => Department | null;
};

export const useDepartmentStore = create<DepartmentState>((set, get) => ({
  departments: anetHospitalHierarchy.departments,
  selectedDepartmentId: null,
  setDepartments: (departments) => set({ departments }),
  selectDepartment: (selectedDepartmentId) => set({ selectedDepartmentId }),
  selectedDepartment: () => get().departments.find((department) => department.id === get().selectedDepartmentId) ?? null,
}));
