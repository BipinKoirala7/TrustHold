export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  sessionRefresh: "/session/refresh",
  google: {
    callback: "/google/callback",
  },
  landlord: {
    root: "/landlord",
  },
  tenant: {
    root: "/tenant",
  },
  profile: "/profile",
  properties: {
    root: "/properties",
  },
  leases: {
    root: "/leases",
    details: (leaseId: string) => `/leases/${leaseId}`,
    new: "/leases/new",
    invitation: "/leases/invitation",
    edit: (leaseId: string) => `/leases/${leaseId}/edit`,
    photos: (leaseId: string) => `/leases/${leaseId}/photos`,
    settlement: (leaseId: string) => `/leases/${leaseId}/settlement`,
    timeline: (leaseId: string) => `/leases/${leaseId}/timeline`,
  },
} as const;
