import { apiSlice } from '@services/apiSlice';

export const apikeyEndpoints = apiSlice.injectEndpoints({
  endpoints: (builders) => ({
    createKey: builders.mutation<void, { biz: string }>({
      query: (body) => ({
        url: '/create',
        method: 'POST',
        body,
      }),
      invalidatesTags: [ 'apiKeys' ],
    }),
    deleteKey: builders.mutation<void, { keyId: string }>({
      query: () => ({
        url: `/api-key/delete`,
        method: 'DELETE',
      }),
      invalidatesTags: [ 'apiKeys' ],
    }),
    getBusinessKeys: builders.query<APIKeyDataList, { merchantId: string }>({
      query: ({ merchantId }) => ({
        url: `/auth/api-keys/merchant/${merchantId}`,
        method: 'GET',
      }),
      providesTags: [ 'apiKeys' ],
    }),
    regenerateKey: builders.mutation<APIKeyDataList, APIKeyInput>({
      query: (body) => ({
        url: `/auth/api-keys/regenerate`,
        method: 'POST',
        body,
      }),
      invalidatesTags: [ 'apiKeys' ],
    }),
    getEnvBusinessKeys: builders.query<void, { merchantId: string; envi: string }>({
      query: ({ merchantId, envi }) => ({
        url: `/${merchantId}/${envi}`,
        method: 'GET',
      }),
      providesTags: [ 'apiKeys' ],
    }),
  }),
});

export const {
  useCreateKeyMutation,
  useDeleteKeyMutation,
  useGetBusinessKeysQuery,
  useLazyGetBusinessKeysQuery,
  useGetEnvBusinessKeysQuery,
  useLazyGetEnvBusinessKeysQuery,
  useRegenerateKeyMutation,
} = apikeyEndpoints;
