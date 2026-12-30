import axios, { InternalAxiosRequestConfig } from "axios";
import { ApiError } from "./api-error";
import { ApiErrorResponse } from "./api";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

type RetryableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

// Endpoints that must never trigger a refresh attempt
const NO_REFRESH_URLS = [
  "auth/token/refresh",
  "auth/login",
  "auth/register",
  "auth/oauth/register",
  "auth/forgot-password",
  "auth/reset-password",
  "admin/login", // change to your real admin login path
];

let refreshPromise: Promise<void> | null = null;

function refreshSession(): Promise<void> {
  if (!refreshPromise) {
    // Use bare axios so this call doesn't go through our interceptor
    refreshPromise = axios
      .post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/token/refresh`,
        {},
        { withCredentials: true },
      )
      .then(() => undefined)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  // Not an HTTP error (e.g. a bug in our own code)
  if (!axios.isAxiosError<ApiErrorResponse>(error)) {
    return new ApiError("Something went wrong. Please try again later.", 0);
  }

  // Request got no response: offline, CORS, timeout, server down
  if (!error.response) {
    return new ApiError(
      "Network error. Please check your connection and try again.",
      0,
    );
  }

  const { status, data } = error.response;
  return new ApiError(
    data?.error?.message ?? "Something went wrong. Please try again.",
    status,
  );
}

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const apiError = toApiError(error);
    const original = error?.config as RetryableConfig | undefined;

    const shouldRefresh =
      typeof window !== "undefined" &&
      apiError.status === 401 &&
      original &&
      !original._retry &&
      !NO_REFRESH_URLS.some((url) => original.url?.includes(url));

    if (shouldRefresh) {
      original._retry = true;
      try {
        await refreshSession();
      } catch {
        // Refresh failed, so the session is gone: don't retry
        throw apiError;
      }
      return api(original); // retry; its own failure goes through this interceptor again
    }

    throw apiError;
  },
);

export default api;
