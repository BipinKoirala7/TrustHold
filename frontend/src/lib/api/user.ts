import api from "./axios";
import type { UpdateUserDto } from "@/lib/schema/userSchema";
import { LeaseActivity } from "./landlord";
import { ApiResponse } from "./api";

const UPDATE_USER_PATH = "user";
export async function updateUser(profile: UpdateUserDto) {
  await api.put(UPDATE_USER_PATH, profile);
}

const RECENT_ACTIVITY_PATH = "user/recent-activity";
export async function getLandlordRecentActivity() {
  const res = await api.get<ApiResponse<LeaseActivity[]>>(RECENT_ACTIVITY_PATH);
  return res.data.data;
}
