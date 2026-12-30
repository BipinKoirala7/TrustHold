import "server-only";

import { ApiResponse } from "./api";
import serverApi from "@/lib/api/server-axios";

export interface LandlordDashboardSummaryDto {
  activeLeases: number;
  moveOutThisMonth: number;
  totalAmountHeldInEscrow: number;
  escrowDepositCount: number;
  totalAmountAwaitingPayment: number;
  totalPendingAmount: number;
  numbOfAwaitingMyAgreement: number;
}

export interface LeaseActivity {
  id: string;
  leaseId: string;
  activity: string;
  description: string;
  createdAt: string;
}

const LANDLORD_DASHBOARD_SUMMARY_STATS_PATH = "landlord/stats";
export async function getLandlordDashboardSummaryStats() {
  const res = await serverApi.get<ApiResponse<LandlordDashboardSummaryDto>>(
    LANDLORD_DASHBOARD_SUMMARY_STATS_PATH,
  );
  return res.data.data;
}
