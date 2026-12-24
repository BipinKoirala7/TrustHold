import "server-only";
import { cache } from "react";
import serverApi from "./server-axios";
import { ApiError } from "./api-error";
import type { PublicUserDto } from "@/lib/schema/userSchema";
import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/routes";

const ME_PATH = "user/me";
export const getSession = cache(async (): Promise<PublicUserDto | null> => {
  try {
    const res = await serverApi.get(ME_PATH);
    return res.data.data;
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) return null;
    throw e;
  }
});

export async function requireSession() {
  const user = await getSession();
  if (!user) redirect(ROUTES.login);
  return user;
}
