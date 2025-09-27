import { apiSlice } from '@services/apiSlice';

export const authEndpoints = apiSlice.injectEndpoints({
  endpoints: (builders) => ({
    login: builders.mutation<UserAuth, { password: string; email: string }>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
      invalidatesTags: [ 'user', 'finecore' ],
    }),
    register: builders.mutation<UserAuth, UserInput>({
      query: (body) => ({
        url: '/auth/register',
        method: 'POST',
        body,
        headers: { 'Content-Type': 'application/json' },
      }),
      invalidatesTags: [ 'user', 'finecore' ],
    }),
    forgotPassword: builders.mutation<void, EmailRecovery>({
      query: (body) => ({
        url: '/auth/forgetpassword',
        method: 'POST',
        body,
      }),
      invalidatesTags: [ 'user', 'finecore' ],
    }),
    verifyOTP: builders.mutation<void, OTPInput>({
      query: (body) => ({
        url: '/auth/verifyforgetpassword',
        method: 'POST',
        body,
      }),
      invalidatesTags: [ 'user', 'finecore' ],
    }),
    resetPassword: builders.mutation<void, { password: string }>({
      query: (body) => ({
        url: '',
        method: 'POST',
        body,
      }),
      invalidatesTags: [ 'user', 'finecore' ],
    }),
    userData: builders.query<UserData, void>({
      query: () => ({
        url: `/users/profile`,
        method: 'GET',
      }),
      providesTags: [ 'user', 'finecore' ],
    }),
    verifyInvite: builders.query<InviteData, string>({
      query: (inviteCode) => ({
        url: `/auth/verify-invite/${inviteCode}`,
        method: 'GET',
      }),
    }),
    invitedRegister: builders.mutation<void, InviteInput>({
      query: (body) => ({
        url: '/auth/inviteduserregister',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLazyUserDataQuery,
  useUserDataQuery,
  useForgotPasswordMutation,
  useVerifyOTPMutation,
  useResetPasswordMutation,
  useVerifyInviteQuery,
  useInvitedRegisterMutation,
} = authEndpoints;
