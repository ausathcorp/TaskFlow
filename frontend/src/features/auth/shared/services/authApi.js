import api from '@/app/api'
import { createSelector } from '@reduxjs/toolkit'

const { VITE_API_URL = "http://localhost:5000/api" } = import.meta.env;

const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation({
      query: (body) => ({
        url: "/auth/register",
        method: "POST",
        body,
      }),
    }),
    login: builder.mutation({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body,
      }),
    }),
    forgotPassword: builder.mutation({
      query: (body) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body,
      }),
    }),
    resetPassword: builder.mutation({
      query: ({ token, data }) => ({
        url: `/auth/reset-password/${token}`,
        method: "POST",
        body: data,
      }),
    }),
    getMe: builder.query({
      query: () => '/auth/me',
      providesTags: ['Auth'],
    }),
    logout: builder.mutation({
      query: (userId) => ({
        url: '/auth/logout',
        method: 'POST',
        body: { userId }
      }),
    }),
  }),
});

const selectGetMeResult = (state) => 
  authApi.endpoints.getMe.select()(state);

export const selectCurrentUser = createSelector(
  [selectGetMeResult],
  (result) => result?.data?.user
);

export const {
  useRegisterMutation,
  useLoginMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useGetMeQuery,
  useLogoutMutation,
} = authApi;
export default authApi;
