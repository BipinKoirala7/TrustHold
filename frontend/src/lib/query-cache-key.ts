export const queryKeys = {
  me: ["me"] as const,
  properties: ["properties"] as const,
  landlordRecentActivity: ["landlord-recent-activity"] as const,
  landlordDashboardSummaryStats: ["landlord-dashboard-summary-stats"] as const,
  leases: ["leases"] as const,
  lease: (leaseId: string) => [queryKeys.leases, leaseId] as const,
} as const;
