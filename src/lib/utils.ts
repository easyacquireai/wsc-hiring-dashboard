import { ROLES, type RoleCategory } from "@/types";

export function getRoleCategoryForRole(role: string): RoleCategory {
  for (const [category, roles] of Object.entries(ROLES)) {
    if (roles.includes(role)) {
      return category as RoleCategory;
    }
  }
  return "admin-roles";
}

export function getAllRoles(): string[] {
  return Object.values(ROLES).flat();
}
