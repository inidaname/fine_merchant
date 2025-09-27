import { apiSlice } from '@services/apiSlice';

const metricsEndpoints = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardMetrics: builder.query<MetricsData, { merchant_id: string }>({
      query: ({ merchant_id }) => ({
        url: `transactions/metrics/${merchant_id}`,
        method: 'GET',
      }),
      providesTags: ['marchant', 'metrics'],
    }),
  }),
});

export const { useGetDashboardMetricsQuery, useLazyGetDashboardMetricsQuery } = metricsEndpoints;
