import { api } from "../../services/api";
import { clearCredentials, setCredentials } from "./authSlice";

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getSetupStatus: builder.query({
      query: () => "/auth/setup-status",
      providesTags: ["Auth"],
    }),

    setupAdmin: builder.mutation({
      query: (payload) => ({
        url: "/auth/setup",
        method: "POST",
        body: payload,
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.data?.user) dispatch(setCredentials(data.data.user));
        } catch {
          // Handled by caller
        }
      },
      invalidatesTags: ["Auth"],
    }),

    login: builder.mutation({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.data?.user) {
            dispatch(setCredentials(data.data.user));
          }
        } catch {
          // Handled by caller
        }
      },
      invalidatesTags: ["Auth"],
    }),

    register: builder.mutation({
      query: (payload) => ({
        url: "/auth/register",
        method: "POST",
        body: payload,
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.data?.user) dispatch(setCredentials(data.data.user));
        } catch {
          // Handled by caller
        }
      },
    }),

    logout: builder.mutation({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
        } finally {
          dispatch(clearCredentials());
          dispatch(api.util.resetApiState());
        }
      },
    }),

    getMe: builder.query({
      query: () => "/auth/me",
      providesTags: ["Auth"],
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setCredentials(data?.data?.user || null));
        } catch {
          dispatch(clearCredentials());
        }
      },
    }),

    listInvitations: builder.query({
      query: () => "/auth/invitations",
      providesTags: ["Auth"],
    }),

    createInvitation: builder.mutation({
      query: (payload) => ({
        url: "/auth/invitations",
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Auth"],
    }),

    revokeInvitation: builder.mutation({
      query: (invitationId) => ({
        url: `/auth/invitations/${invitationId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const {
  useGetSetupStatusQuery,
  useSetupAdminMutation,
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useGetMeQuery,
  useListInvitationsQuery,
  useCreateInvitationMutation,
  useRevokeInvitationMutation,
} = authApi;
