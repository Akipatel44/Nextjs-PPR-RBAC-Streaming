import type { Campaign } from "@/lib/demo-data";

export type Role = "admin" | "manager" | "client";

export type Permission = "finance:read" | "campaign:read" | "campaign:write";

export type DemoUserKey = "alice" | "bob" | "cathy";

export type DemoUser = {
  key: DemoUserKey;
  displayName: string;
  role: Role;

  /** Used for ACL checks on resources owned by a client */
  clientId?: string;

  /** Used for ACL checks where a manager is assigned to multiple clients */
  assignedClientIds: string[];
};

const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  admin: ["finance:read", "campaign:read", "campaign:write"],
  manager: ["campaign:read", "campaign:write"],
  client: ["campaign:read"],
};

export function permissionsForRole(role: Role) {
  return ROLE_PERMISSIONS[role];
}

export function hasPermission(user: DemoUser, permission: Permission) {
  return permissionsForRole(user.role).includes(permission);
}

/** ACL-style resource rule: access depends on both role AND resource ownership. */
export function canAccessCampaign(user: DemoUser, campaign: Campaign) {
  if (user.role === "admin") return true;

  if (user.role === "manager") {
    return user.assignedClientIds.includes(campaign.ownerClientId);
  }

  if (user.role === "client") {
    return user.clientId === campaign.ownerClientId;
  }

  return false;
}
