"use client";

import { useAuthStore, useDepartmentStore, useHospitalStore, useRBACStore, useUnitStore } from "@/stores";
import type { RBAContext } from "@/types";

export function useRBACContext(): RBAContext {
  const user = useAuthStore((state) => state.user);
  const activeRoleKeys = useRBACStore((state) => state.activeRoleKeys);
  const activePermissionKeys = useRBACStore((state) => state.activePermissionKeys);
  const selectedHospitalId = useHospitalStore((state) => state.selectedHospitalId);
  const selectedDepartmentId = useDepartmentStore((state) => state.selectedDepartmentId);
  const selectedUnitId = useUnitStore((state) => state.selectedUnitId);

  return {
    userId: user?.id,
    roleKeys: activeRoleKeys,
    permissionKeys: activePermissionKeys,
    hospitalId: selectedHospitalId ?? undefined,
    departmentId: selectedDepartmentId ?? undefined,
    unitId: selectedUnitId ?? undefined,
    scope: selectedUnitId ? "unit" : selectedDepartmentId ? "department" : selectedHospitalId ? "hospital" : "global",
  };
}
