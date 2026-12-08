import { z } from "zod";
import { PropertySummaryDto } from "./propertySchema";
import { UserSummaryDto } from "./userSchema";

export type LeaseStatus =
  | "PENDING_TENANT"
  | "PENDING_MOVE_IN"
  | "PENDING_DEPOSIT"
  | "ACTIVE"
  | "MOVE_OUT_IN_PROGRESS"
  | "PENDING_SETTLEMENT"
  | "SETTLEMENT_AGREED"
  | "CANCELLED"
  | "MOVED_OUT";

export type DepositStatus = "UNPAID" | "PAID" | "RELEASED";

export interface Lease {
  id: string;
  version: number;
  propertyId: string;
  landlordId: string;
  tenantId: string | null;
  monthlyRent: number;
  depositAmount: number;
  depositStatus: DepositStatus;
  startDate: string;
  endDate: string;
  status: LeaseStatus;
  movedInAt: string | null;
  moveOutInitiatedAt: string | null;
  moveOutInitiatedBy: string | null;
  movedOutAt: string | null;
  settled: boolean;
  createdAt: string;
  updatedAt: string;
}

export type LeaseSummaryDto = Omit<
  Lease,
  | "landlordId"
  | "tenantId"
  | "movedInAt"
  | "moveOutInitiatedAt"
  | "moveOutInitiatedBy"
  | "movedOutAt"
  | "settled"
> & {
  propertySummary: PropertySummaryDto;
  tenantName: string | null;
};

export const leaseStatusMeta: Record<
  LeaseStatus,
  { label: string; className: string }
> = {
  PENDING_TENANT: {
    label: "Pending Tenant",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  PENDING_MOVE_IN: {
    label: "Pending Move In",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  PENDING_DEPOSIT: {
    label: "Pending Deposit",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  ACTIVE: {
    label: "Active",
    className: "border-green-200 bg-green-50 text-green-700",
  },
  MOVE_OUT_IN_PROGRESS: {
    label: "Move Out In Progress",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  PENDING_SETTLEMENT: {
    label: "Pending Settlement",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  SETTLEMENT_AGREED: {
    label: "Agreed",
    className: "border-green-200 bg-green-50 text-green-700",
  },
  CANCELLED: {
    label: "Cancelled",
    className: "border-red-200 bg-red-50 text-red-700",
  },
  MOVED_OUT: {
    label: "Moved Out",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
};

export const createLeaseSchema = z.object({
  propertyId: z.string().min(1, "Property is required"),
  tenantEmail: z
    .string()
    .nonempty("Tenant email is required")
    .pipe(z.email("Invalid email address")),
  monthlyRent: z
    .number("Monthly rent must be a number")
    .min(0, "Monthly rent must be greater than or equal to 0"),
  depositAmount: z
    .number("Deposit amount must be a number")
    .min(0, "Deposit amount must be greater than or equal to 0"),
  startDate: z.coerce
    .date("Start date must be a valid date")
    .min(new Date(), "Start date must be in the future"),
});

export type CreateLeaseValues = z.input<typeof createLeaseSchema>;
export type CreateLeaseDto = z.infer<typeof createLeaseSchema>;

export const NextAction = {
  WAIT_FOR_TENANT: "WAIT_FOR_TENANT",
  PAY_DEPOSIT: "PAY_DEPOSIT",
  VERIFYING_PAYMENT: "VERIFYING_PAYMENT",
  WAIT_FOR_DEPOSIT: "WAIT_FOR_DEPOSIT",
  UPLOAD_MOVE_IN_PHOTOS: "UPLOAD_MOVE_IN_PHOTOS",
  CONFIRM_MOVE_IN: "CONFIRM_MOVE_IN",
  WAIT_FOR_MOVE_IN_CONFIRMATION: "WAIT_FOR_MOVE_IN_CONFIRMATION",
  START_MOVE_OUT: "START_MOVE_OUT",
  UPLOAD_MOVE_OUT_PHOTOS: "UPLOAD_MOVE_OUT_PHOTOS",
  CONFIRM_MOVE_OUT: "CONFIRM_MOVE_OUT",
  WAIT_FOR_MOVE_OUT_CONFIRMATION: "WAIT_FOR_MOVE_OUT_CONFIRMATION",
  PROPOSE_SETTLEMENT: "PROPOSE_SETTLEMENT",
  REVIEW_PROPOSAL: "REVIEW_PROPOSAL",
  WAIT_FOR_OTHER_PARTY: "WAIT_FOR_OTHER_PARTY",
  WAIT_FOR_ADMIN: "WAIT_FOR_ADMIN",
  CLOSE_SETTLEMENT: "CLOSE_SETTLEMENT",
  VIEW_RELEASE: "VIEW_RELEASE",
} as const;

export type NextAction = (typeof NextAction)[keyof typeof NextAction];

export type LeaseDetailDto = Omit<
  Lease,
  "propertyId" | "landlordId" | "tenantId"
> & {
  property: PropertySummaryDto;
  landlord: UserSummaryDto;
  tenant: UserSummaryDto | null;
  nextAction: NextAction | null;
};
