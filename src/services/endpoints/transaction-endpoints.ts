import { apiSlice } from '@services/apiSlice';

const transactionsEndpoint = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getTransactions: builder.query<TransactionsList, ParamsQury>({
      query: ({ merchant_id, page, limit }) => ({
        url: `/transactions/merchant/${merchant_id}`,
        method: 'GET',
        params: {
          page: page ? page : 1,
          limit,
        },
      }),
      providesTags: ['metrics', 'transactions'],
    }),
  }),
});

export const { useGetTransactionsQuery, useLazyGetTransactionsQuery } = transactionsEndpoint;

interface ParamsQury {
  merchant_id: string;
  page?: number;
  limit?: number;
}
