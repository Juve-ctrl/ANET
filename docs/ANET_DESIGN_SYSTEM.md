# ANET Design System Standards

ANET UI must read as a national healthcare intelligence platform, not a generic admin dashboard. Components must support Ministry, hospital, department, and unit contexts without redesign.

## Component standards

- Build reusable primitives under `components/ui/*`.
- Keep domain workflows out of UI primitives. Patient/admission/lab modules consume these components later.
- Components must accept `className` for composition and use `cn()` for merging.
- Components with state or event handlers use `"use client"`.
- RBAC-aware actions use `PermissionAwareButton`, `RBACGuard`, or column-level `requiredPermissions`.
- Status language must use healthcare status tokens: `success`, `warning`, `critical`, `emergency`, `information`, `pending`, `completed`, `cancelled`, `transferred`, `discharged`, `admitted`.

## Naming standards

- Component files use kebab-case: `dashboard-grid.tsx`, `empty-state.tsx`.
- Exported components use PascalCase: `DashboardGrid`, `EmergencyAlert`, `PermissionAwareButton`.
- Generic reusable components live in `components/ui`.
- Shell-specific components live in `components/shell`.
- Future module-specific components must live under their future module/feature folder and import from `components/ui`.

## Usage standards

```tsx
import { Button, DashboardCard, StatusBadge } from "@/components/ui";

<DashboardCard title="ICU command signal">
  <StatusBadge status="critical" />
  <Button variant="emergency">Escalate</Button>
</DashboardCard>
```

- Do not duplicate buttons, cards, badges, alerts, loaders, tables, modals, drawers, empty states, or search in modules.
- Use `DataTable` for patient/admission/pharmacy/laboratory tables.
- Use `DashboardGrid`, `WidgetGrid`, and `WidgetContainer` for dashboard layouts.
- Use `Modal` for blocking decisions and `Drawer` for contextual details.

## Accessibility standards

- Buttons must use semantic `<button>` with disabled and loading states.
- Inputs must expose labels, errors, success messages, and `aria-invalid` where relevant.
- Modals/drawers must use `role="dialog"` and `aria-modal="true"`.
- Critical/emergency alerts use `role="alert"`.
- Color cannot be the only meaning; badge labels and alert text must be explicit.

## Design rules

- Use healthcare status colors only through tokens/classes.
- Emergency UI may use pulse animation and `shadow-emergency`; routine UI must not.
- Prefer dense but readable command-center spacing.
- Do not introduce third-party UI kits without an architecture review.
- Do not change Phase 1 providers, stores, RBAC, navigation, layouts, or route structure to add UI components.

## Storybook-ready architecture

Recommended future Storybook structure:

```text
components/
└── ui/
    ├── button.tsx
    ├── button.stories.tsx
    ├── card.tsx
    ├── card.stories.tsx
    ├── table.tsx
    ├── table.stories.tsx
    └── ...
```

Story files should:

- import components from `components/ui`;
- mock RBAC context through providers, not by bypassing guards;
- include light/dark mode stories;
- include loading, error, disabled, no-permission, and emergency examples;
- avoid real patient data.

## Phase 2 component inventory

- Tokens: color, typography, spacing, radius, elevation, animation, z-index, layout, healthcare status.
- Typography: page, section, card, widget, table, body, caption, metric, alert text.
- Buttons: primary, secondary, outline, ghost, danger, success, emergency, icon, loading, permission-aware.
- Inputs/forms: text/email/password/phone/search/number/date/time/textarea/input group, form wrapper/section/grid/actions/messages.
- Cards: dashboard, statistic, metric, patient summary, alert, department, unit, information, action.
- Tables: sorting, filtering, pagination, column visibility, bulk selection, export-ready marker, RBAC-aware columns.
- Overlays: modal/dialog/confirmation/approval/delete/emergency dialogs, left/right/details/patient/department/unit drawers.
- Badges: status, priority, role, department, unit, permission.
- Alerts: info, success, warning, critical, emergency.
- Notifications: bell, counter, item, card, panel.
- Loading/empty states: page/card/table/widget/dashboard loaders, skeletons, no data/patients/results/permissions/assignments/departments.
- Analytics/search/grid/icons: KPI/trend/metric/summary widgets, global/quick search, dashboard/widget/responsive grids, centralized icon architecture.
