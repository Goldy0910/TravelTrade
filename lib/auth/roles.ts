import type { UserRole } from "@/types";

export const USER_ROLES: UserRole[] = ["agent", "supplier", "admin"];

export function isUserRole(value: string): value is UserRole {
  return USER_ROLES.includes(value as UserRole);
}

export function hasRole(role: UserRole, allowed: UserRole | UserRole[]) {
  const allowedRoles = Array.isArray(allowed) ? allowed : [allowed];
  return allowedRoles.includes(role);
}
