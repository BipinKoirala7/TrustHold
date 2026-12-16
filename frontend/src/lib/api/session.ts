import "server-only";
import { cache } from "react";
import serverApi from "./server-axios";
import { ApiError } from "./error";
import type { PublicUserDto } from "@/lib/schema/userSchema";

export const getSession = cache(async (): Promise<PublicUserDto | null> => {
  try {
    const res = await serverApi.get("user/me");
    return res.data.data;
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) return null;
    throw e;
  }
});
