import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function BaseIcon({ children, ...props }: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="20" {...props}>
      {children}
    </svg>
  );
}

export function HealthcareIcon(props: IconProps) {
  return <BaseIcon {...props}><path d="M12 3v18M3 12h18" /><path d="M7 7h10v10H7z" /></BaseIcon>;
}

export function DepartmentIcon(props: IconProps) {
  return <BaseIcon {...props}><path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16" /><path d="M9 21v-6h6v6M8 8h.01M12 8h.01M16 8h.01M8 12h.01M16 12h.01" /></BaseIcon>;
}

export function UnitIcon(props: IconProps) {
  return <BaseIcon {...props}><path d="M4 7h16M4 12h16M4 17h16" /><path d="M7 4v16M17 4v16" /></BaseIcon>;
}

export function AdministrationIcon(props: IconProps) {
  return <BaseIcon {...props}><path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="m3 13 9 5 9-5" /></BaseIcon>;
}

export function AnalyticsIcon(props: IconProps) {
  return <BaseIcon {...props}><path d="M4 19V5M4 19h16" /><path d="M8 16v-5M12 16V8M16 16v-9" /></BaseIcon>;
}

export function SecurityIcon(props: IconProps) {
  return <BaseIcon {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></BaseIcon>;
}

export const anetIcons = {
  healthcare: HealthcareIcon,
  department: DepartmentIcon,
  unit: UnitIcon,
  administration: AdministrationIcon,
  analytics: AnalyticsIcon,
  security: SecurityIcon,
};
