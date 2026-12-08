"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { getCurrentUser, homePathFor, login } from "@/lib/api/auth";
import { ApiError, handleError } from "@/lib/api/error";
import { toast } from "sonner";
import { LoginUserDto } from "@/lib/schema/authSchema";
import { queryKeys } from "@/lib/query-cache-key";
import { PublicUserDto } from "@/lib/schema/userSchema";

export function useLogin() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation<PublicUserDto, ApiError, LoginUserDto>({
    mutationFn: async (values: LoginUserDto) => {
      await login(values);
      const user = await queryClient.query({
        queryKey: queryKeys.me,
        queryFn: getCurrentUser,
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
    onSuccess: (user) => router.replace(homePathFor(user.role)),
    onError: (error) => handleError(error, "Login in Failed"),
  });
}
