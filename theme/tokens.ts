export const colorTokens = {
  primary: {
    50: "#ecfeff",
    100: "#cffafe",
    200: "#a5f3fc",
    300: "#67e8f9",
    400: "#22d3ee",
    500: "#06b6d4",
    600: "#0891b2",
    700: "#0e7490",
    800: "#155e75",
    900: "#164e63",
    950: "#083344",
  },
  ministry: {
    50: "#eef2ff",
    100: "#e0e7ff",
    500: "#6366f1",
    700: "#4338ca",
    900: "#312e81",
  },
  hospital: {
    50: "#f0fdf4",
    100: "#dcfce7",
    500: "#22c55e",
    700: "#15803d",
    900: "#14532d",
  },
  department: {
    50: "#fff7ed",
    100: "#ffedd5",
    500: "#f97316",
    700: "#c2410c",
    900: "#7c2d12",
  },
  unit: {
    50: "#fdf4ff",
    100: "#fae8ff",
    500: "#d946ef",
    700: "#a21caf",
    900: "#701a75",
  },
  status: {
    normal: "#14b8a6",
    warning: "#f59e0b",
    critical: "#ef4444",
    emergency: "#dc2626",
    success: "#22c55e",
    info: "#3b82f6",
    information: "#3b82f6",
    pending: "#a855f7",
    completed: "#16a34a",
    cancelled: "#64748b",
    transferred: "#0ea5e9",
    discharged: "#059669",
    admitted: "#2563eb",
  },
};

export const spacingTokens = {
  shell: "1.5rem",
  sidebar: "18rem",
  sidebarCollapsed: "5.25rem",
  topbar: "4.5rem",
  workspace: "1.25rem",
};

export const radiusTokens = {
  card: "1.25rem",
  panel: "1.5rem",
  control: "0.875rem",
  enterprise: "1.75rem",
};

export const shadowTokens = {
  enterprise: "0 20px 60px -32px rgba(15, 23, 42, 0.45)",
  panel: "0 16px 48px -32px rgba(15, 23, 42, 0.35)",
  focus: "0 0 0 4px rgba(6, 182, 212, 0.20)",
  emergency: "0 24px 80px -36px rgba(220, 38, 38, 0.65)",
};

export const elevationTokens = {
  flat: "none",
  raised: shadowTokens.panel,
  overlay: shadowTokens.enterprise,
  emergency: shadowTokens.emergency,
};

export const zIndexTokens = {
  base: "0",
  dropdown: "1000",
  sticky: "1100",
  overlay: "1200",
  modal: "1300",
  toast: "1400",
  emergency: "1500",
};

export const layoutTokens = {
  maxPageWidth: "90rem",
  contentGutter: "1.5rem",
  commandBarHeight: "4.5rem",
  dashboardMinColumnWidth: "18rem",
  clinicalPanelWidth: "28rem",
  drawerWidth: "32rem",
};

export const typographyTokens = {
  fontFamily: {
    sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
    clinical: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
    mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"],
  },
  fontSize: {
    "display-lg": ["3.5rem", { lineHeight: "1", letterSpacing: "-0.04em" }] as [
      string,
      { lineHeight: string; letterSpacing: string },
    ],
    "display-md": ["2.75rem", { lineHeight: "1.05", letterSpacing: "-0.035em" }] as [
      string,
      { lineHeight: string; letterSpacing: string },
    ],
    "heading-lg": ["2rem", { lineHeight: "1.15", letterSpacing: "-0.025em" }] as [
      string,
      { lineHeight: string; letterSpacing: string },
    ],
    "heading-md": ["1.5rem", { lineHeight: "1.25", letterSpacing: "-0.02em" }] as [
      string,
      { lineHeight: string; letterSpacing: string },
    ],
    "body-lg": ["1.125rem", { lineHeight: "1.75" }] as [string, { lineHeight: string }],
    "body-md": ["1rem", { lineHeight: "1.65" }] as [string, { lineHeight: string }],
    "body-sm": ["0.875rem", { lineHeight: "1.55" }] as [string, { lineHeight: string }],
    "caption": ["0.75rem", { lineHeight: "1.35", letterSpacing: "0.04em" }] as [
      string,
      { lineHeight: string; letterSpacing: string },
    ],
  },
};

export const animationTokens = {
  keyframes: {
    "fade-in": {
      "0%": { opacity: "0" },
      "100%": { opacity: "1" },
    },
    "slide-up": {
      "0%": { opacity: "0", transform: "translateY(12px)" },
      "100%": { opacity: "1", transform: "translateY(0)" },
    },
    "emergency-pulse": {
      "0%, 100%": { boxShadow: "0 0 0 0 rgba(220, 38, 38, 0.5)" },
      "50%": { boxShadow: "0 0 0 12px rgba(220, 38, 38, 0)" },
    },
  },
  animation: {
    "fade-in": "fade-in 180ms ease-out",
    "slide-up": "slide-up 240ms ease-out",
    "emergency-pulse": "emergency-pulse 1.8s ease-in-out infinite",
  },
};

export const healthcareStatusTokens = {
  success: { label: "Success", color: colorTokens.status.success },
  warning: { label: "Warning", color: colorTokens.status.warning },
  critical: { label: "Critical", color: colorTokens.status.critical },
  emergency: { label: "Emergency", color: colorTokens.status.emergency },
  information: { label: "Information", color: colorTokens.status.information },
  pending: { label: "Pending", color: colorTokens.status.pending },
  completed: { label: "Completed", color: colorTokens.status.completed },
  cancelled: { label: "Cancelled", color: colorTokens.status.cancelled },
  transferred: { label: "Transferred", color: colorTokens.status.transferred },
  discharged: { label: "Discharged", color: colorTokens.status.discharged },
  admitted: { label: "Admitted", color: colorTokens.status.admitted },
} as const;

export const statusColorTokens = colorTokens.status;
