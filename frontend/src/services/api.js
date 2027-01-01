import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { clearCredentials, setCredentials } from "../features/auth/authSlice";

const baseUrl = import.meta.env.VITE_API_BASE_URL || "/api/v1";

const rawBaseQuery = fetchBaseQuery({
  baseUrl,
  credentials: "include",
});

const NO_REFRESH_PATHS = [
  "/auth/setup",
  "/auth/setup-status",
  "/auth/login",
  "/auth/register",
  "/auth/refresh",
  "/auth/logout",
];

/**
 * Automatically retries once after refreshing HttpOnly cookies on 401.
 */
const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  const url = typeof args === "string" ? args : args?.url || "";
  const shouldSkipRefresh = NO_REFRESH_PATHS.some((path) => url.startsWith(path));

  if (result.error && result.error.status === 401 && !shouldSkipRefresh) {
    const refreshResult = await rawBaseQuery(
      { url: "/auth/refresh", method: "POST" },
      api,
      extraOptions
    );

    if (refreshResult.data?.data?.user) {
      api.dispatch(setCredentials(refreshResult.data.data.user));
      result = await rawBaseQuery(args, api, extraOptions);
    } else {
      api.dispatch(clearCredentials());
    }
  }

  return result;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "Auth",
    "User",
    "Player",
    "Team",
    "Series",
    "Match",
    "Innings",
    "Statistics",
    "Award",
    "Gallery",
    "Comment",
  ],
  endpoints: (builder) => ({
    getHealth: builder.query({
      query: () => "/health",
    }),
  }),
});

export const { useGetHealthQuery } = api;
