export function isHubAdmin(memberships: readonly { role?: string | null }[]): boolean {
  return memberships.some((membership) => membership.role === "admin");
}
