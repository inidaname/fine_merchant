import { apiSlice } from '@services/apiSlice';

interface BankInput {
  sort_code: string;
  account_number: string;
  merchant_id: string
}

const utilsEndpoints = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    verifyDoja: builder.query<APIDataType<object>, { merchant_id: string }>({
      query: ({ merchant_id }) => ({
        url: `/merchants/${merchant_id}/dojahverifycheck`,
        method: 'GET',
      }),
    }),
    switchENV: builder.mutation<APIDataType<object>, ENVPayload>({
      query: ({ environment, merchant_id }) => ({
        url: `/merchants/${merchant_id}/environment`,
        method: 'POST',
        body: { environment },
      }),
      invalidatesTags: [ 'marchant', 'metrics', 'wallet' ],
    }),
    getBankList: builder.query<BankListData, void>({
      query: () => ({
        url: '/merchants/banks',
        method: 'GET',
      }),
      providesTags: [ 'util' ],
    }),
    verfiyBankDetails: builder.mutation<AcctDetailData, BankInput>({
      query: ({ merchant_id, ...body }) => ({
        url: `/merchants/${merchant_id}/accounts/verify`,
        method: 'POST',
        body,
      }),
    }),
    uploadDoc: builder.mutation<{ file_url: string }, { formData: FormData, merchant_id: string }>({
      query: ({ formData, merchant_id }) => {
        return {
          url: `/merchants/${merchant_id}/upload`,
          method: 'POST',
          body: formData,
        };
      },
    }),
    sendMoney: builder.mutation<{ file_url: string }, SendMoneyInput>({
      query: (body) => {
        return {
          url: '/transfers/bank',
          method: 'POST',
          body,
        };
      },
    }),
  }),
});

export const {
  useGetBankListQuery,
  useLazyGetBankListQuery,
  useVerfiyBankDetailsMutation,
  useUploadDocMutation,
  useSendMoneyMutation,
  useVerifyDojaQuery,
  useLazyVerifyDojaQuery,
  useSwitchENVMutation,
} = utilsEndpoints;

interface ENVPayload {
  environment: 'SANDBOX' | 'LIVE';
  merchant_id: string;
}
