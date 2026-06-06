"use client";

import { useDepartmentStore, useHospitalStore, useUnitStore } from "@/stores";

export function useCurrentHierarchy() {
  const selectedHospital = useHospitalStore((state) => state.selectedHospital());
  const selectedDepartment = useDepartmentStore((state) => state.selectedDepartment());
  const selectedUnit = useUnitStore((state) => state.selectedUnit());

  return {
    selectedHospital,
    selectedDepartment,
    selectedUnit,
  };
}
