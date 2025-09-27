import { apiSlice } from '@services/apiSlice';

const accountsWalletEndpoint = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAccountsMetric: builder.query<APIDataType<AWMetric>, string>({
      query: (merchant_id) => ({
        url: `/financial-accounts/${merchant_id}/metrics`,
        method: 'GET',
      }),
      providesTags: ['accounts', 'wallets'],
    }),
    getAccounts: builder.query<ListType<AccountWalletData>, GetAccountData>({
      query: ({ merchant_id, type }) => ({
        url:
          type === 'WALLET'
            ? `/financial-accounts/${merchant_id}`
            : `/financial-accounts/${merchant_id}/accounts`,
        method: 'GET',
        params: {
          account_type: type,
        },
      }),
      providesTags: ['accounts', 'wallets'],
    }),
    createFinanceDynamicAccount: builder.mutation<APIDataType<AccountWalletData>, AcctPayload>({
      query: ({ merchant_id, ...body }) => ({
        url: `/financial-accounts/${merchant_id}/accounts/dynamic`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['accounts', 'wallets'],
    }),
    createFinanceStaticAccount: builder.mutation<APIDataType<AccountWalletData>, AcctPayload>({
      query: ({ merchant_id, ...body }) => ({
        url: `/financial-accounts/${merchant_id}/accounts/static`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['accounts', 'wallets'],
    }),
    createFinanceWallet: builder.mutation<APIDataType<AccountWalletData>, WalletPayload>({
      query: ({ merchant_id, ...body }) => ({
        url: `/financial-accounts/${merchant_id}/wallets`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['accounts', 'wallets'],
    }),
    getSingleAcctWallet: builder.query<APIDataType<AccountWalletData>, SingleQuery>({
      query: ({ merchant_id, account_id }) => ({
        url: `/financial-accounts/${merchant_id}/${account_id}`,
        method: 'GET',
      }),
      providesTags: ['wallet', 'accounts', 'wallets'],
    }),
  }),
});

export const {
  useGetAccountsMetricQuery,
  useLazyGetAccountsMetricQuery,
  useGetAccountsQuery,
  useLazyGetAccountsQuery,
  useCreateFinanceDynamicAccountMutation,
  useCreateFinanceStaticAccountMutation,
  useGetSingleAcctWalletQuery,
  useCreateFinanceWalletMutation,
  useLazyGetSingleAcctWalletQuery,
} = accountsWalletEndpoint;

interface GetAccountData {
  merchant_id: string;
  type: 'STATIC' | 'DYNAMIC' | 'WALLET' | 'ACCOUNT';
}

interface SingleQuery {
  merchant_id: string;
  account_id: string;
}

interface AcctPayload {
  merchant_id: string;
  first_name?: string;
  last_name?: string;
  email_address?: string;
  phone_number?: string;
  amount?: number;
  duration_in_minutes?: number;
}

interface WalletPayload {
  merchant_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  address: string;
  date_of_birth: string;
  bvn: string;
}
