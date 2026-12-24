"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { getSession, homePathFor, login } from "@/lib/api/auth";
import { ApiError, handleError } from "@/lib/api/api-error";
import { LoginUserDto } from "@/lib/schema/authSchema";
import { queryKeys } from "@/lib/query-cache-key";
import { PublicUserDto } from "@/lib/schema/userSchema";

export function useLogin(returnTo?: string) {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation<PublicUserDto, ApiError, LoginUserDto>({
    mutationFn: async (values: LoginUserDto) => {
      await login(values);
      const user = await queryClient.query({
        queryKey: queryKeys.me,
        queryFn: getSession,
        staleTime: 0,
      });
      if (!user)
        throw new ApiError(
          "Signed in, but could not load your account.",
          500,
          "AUTH_INTERNAL_SERVER_ERROR",
        );
      return user;
    },
    onSuccess: (user) => {
      if (returnTo) {
        const url = new URL(returnTo, window.location.origin);
        if (url.origin === window.location.origin) {
          router.push(url.pathname + url.search + url.hash);
          return;
        }
      }
      router.replace(homePathFor(user.role));
    },
    onError: (error) => handleError(error, "Login in Failed"),
  });
}
