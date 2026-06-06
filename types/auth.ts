import type { ISODateTime, UUID } from "./common";
import type { UserDepartmentAssignment } from "./healthcare";
import type { PermissionKey, Role, RoleKey } from "./rbac";

export type JWTClaims = {
  sub: UUID;
  iss: string;
  aud: string;
  exp: number;
  iat: number;
  jti: UUID;
  email: string;
  roles: RoleKey[];
  permissions: PermissionKey[];
  hospitalId?: UUID;
  departmentId?: UUID;
  unitId?: UUID;
};

export type User = {
  id: UUID;
  email: string;
  firstName: string;
  lastName: string;
  displayName: string;
  roles: Role[];
  permissions: PermissionKey[];
  assignments: UserDepartmentAssignment[];
  status: "active" | "inactive" | "locked";
  lastAuthenticatedAt?: ISODateTime;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresAt: ISODateTime;
  refreshTokenExpiresAt: ISODateTime;
};

export type AuthSession = {
  user: User;
  tokens: AuthTokens;
  claims: JWTClaims;
  authenticatedAt: ISODateTime;
};

export type SessionValidationResult = {
  valid: boolean;
  session?: AuthSession;
  reason?: "missing_session" | "expired" | "invalid" | "refresh_failed";
};
