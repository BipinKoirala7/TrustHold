import "server-only";
import axios from "axios";
import { cookies } from "next/headers";
import { toApiError } from "./axios";

const serverApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

serverApi.interceptors.request.use(async (config) => {
  // read per request, so each user gets their own cookies
  config.headers.set("Cookie", (await cookies()).toString());
  return config;
});

serverApi.interceptors.response.use(
  (res) => res,
  (error) => {
    throw toApiError(error);
  },
);

export default serverApi;
