import { apiSlice } from '@services/apiSlice';

const walletEndpoint = apiSlice.injectEndpoints({
  endpoints: (builders) => ({
    getMerchantWallet: builders.query<WalletData, string>({
      query: (merchant_id) => ({
        url: `/wallets/merchant/${merchant_id}`,
        method: 'GET',
      }),
      providesTags: ['wallet'],
    }),
    fundWallet: builders.mutation<WalletData, string>({
      query: (merchant_id) => ({
        url: `/wallets/merchant/fund/${merchant_id}`,
        method: 'POST',
      }),
      invalidatesTags: ['wallet'],
    }),
  }),
});

export const { useGetMerchantWalletQuery, useLazyGetMerchantWalletQuery, useFundWalletMutation } =
  walletEndpoint;
