import type { UUID } from "@/types";

export function createUUID(): UUID {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID() as UUID;
  }

  return "00000000-0000-4000-8000-000000000000";
}
