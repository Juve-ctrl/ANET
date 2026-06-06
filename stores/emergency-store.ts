"use client";

import { create } from "zustand";

import type { EmergencyAlert, UUID } from "@/types";

type EmergencyState = {
  alerts: EmergencyAlert[];
  addAlert: (alert: EmergencyAlert) => void;
  acknowledgeAlert: (alertId: UUID) => void;
  deactivateAlert: (alertId: UUID) => void;
  activeAlerts: () => EmergencyAlert[];
};

export const useEmergencyStore = create<EmergencyState>((set, get) => ({
  alerts: [],
  addAlert: (alert) =>
    set((state) => ({
      alerts: [alert, ...state.alerts.filter((existing) => existing.id !== alert.id)],
    })),
  acknowledgeAlert: (alertId) =>
    set((state) => ({
      alerts: state.alerts.map((alert) =>
        alert.id === alertId ? { ...alert, acknowledgedAt: new Date().toISOString() } : alert,
      ),
    })),
  deactivateAlert: (alertId) =>
    set((state) => ({
      alerts: state.alerts.map((alert) => (alert.id === alertId ? { ...alert, active: false } : alert)),
    })),
  activeAlerts: () => get().alerts.filter((alert) => alert.active),
}));
