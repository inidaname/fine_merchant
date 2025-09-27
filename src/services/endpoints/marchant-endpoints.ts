import { apiSlice } from '@services/apiSlice';

interface DocsInput {
  body: MerchantDocsInput[];
  merchant_id: string;
}

const marchantEndpoints = apiSlice.injectEndpoints({
  endpoints: (builders) => ({
    createMarchant: builders.mutation<MerchantData, MerchantInput & { merchant_id: string }>({
      query: ({ merchant_id, ...body }) => ({
        url: `/merchants/${merchant_id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: [ 'marchant' ],
    }),
    addMarchantAddress: builders.mutation<void, AddressInput>({
      query: ({ merchantId, ...body }) => ({
        url: `/merchants/${merchantId}/address`,
        method: 'POST',
        body,
      }),
      invalidatesTags: [ 'marchant' ],
    }),
    getMerchantAddress: builders.query<AddressData, Pick<AddressInput, 'merchantId'>>({
      query: ({ merchantId }) => ({
        url: `/merchants/${merchantId}/address`,
        method: 'GET',
      }),
      providesTags: [ 'marchant' ],
    }),
    addMarchantShareholder: builders.mutation<void, ShareholderInput>({
      query: ({ merchantId, ...body }) => ({
        url: `/merchants/${merchantId}/shareholder`,
        method: 'POST',
        body: [ body ],
      }),
      invalidatesTags: [ 'marchant' ],
    }),
    addMarchantShareholderKYB: builders.mutation<
      void,
      Partial<KYBFormField[ 'shareholder' ]> & { merchantId: string }
    >({
      query: ({ merchantId, ...body }) => ({
        url: `/merchants/${merchantId}/shareholders`,
        method: 'POST',
        body,
      }),
      invalidatesTags: [ 'marchant' ],
    }),
    addMerchantDocuments: builders.mutation<MerchantDocsData, DocsInput>({
      query: ({ body, merchant_id }) => ({
        url: `/merchants/${merchant_id}/document`,
        method: 'POST',
        body,
      }),
      invalidatesTags: [ 'docs' ],
    }),
    getMerchantDocuments: builders.query<MerchantDocsData, { merchant_id: string }>({
      query: ({ merchant_id }) => ({
        url: `/merchants/${merchant_id}/document`,
        method: 'GET',
      }),
      providesTags: [ 'docs' ],
    }),
    getMarchantShareholder: builders.query<ShareholerData, Pick<ShareholderInput, 'merchantId'>>({
      query: ({ merchantId }) => ({
        url: `/merchants/${merchantId}/shareholder`,
        method: 'GET',
      }),
      providesTags: [ 'marchant' ],
    }),
    getMerchantUsers: builders.query<MerchantList, { merchantId: string }>({
      query: ({ merchantId }) => ({
        url: `/merchants/${merchantId}/member`,
        method: 'GET',
      }),
      providesTags: [ 'marchant', 'finecore' ],
    }),
    getMerchants: builders.query<MerchantList, void>({
      query: () => ({
        url: `/merchants/member`,
        method: 'GET',
      }),
      providesTags: [ 'marchant', 'finecore' ],
    }),
    getMerchantById: builders.query<BusinessData, { merchant_id: string }>({
      query: ({ merchant_id }) => ({
        url: `/merchants/${merchant_id}`,
        method: 'GET',
      }),
      providesTags: [ 'marchant', 'finecore' ],
    }),
    deleteDocument: builders.mutation<void, DeletDocPayload>({
      query: ({ merchant_id, ...body }) => ({
        url: `/merchants/${merchant_id}/documentdelete`,
        method: 'POST',
        body,
      }),
      invalidatesTags: [ 'docs' ],
    }),
    inviteAdmin: builders.mutation<InviteData, InvitePayload>({
      query: ({ merchant_id, ...body }) => ({
        url: `/merchants/${merchant_id}/invite-member`,
        method: 'POST',
        body,
      }),
      invalidatesTags: [ 'admin' ],
    }),
    getInvited: builders.query<InvitedList, string>({
      query: (merchant_id) => ({
        url: `/merchants/${merchant_id}/member/invitations`,
        method: 'GET',
      }),
      providesTags: [ 'admin' ],
    }),
    editCallbackURL: builders.mutation<void, CallbackForm>({
      query: ({ merchant_id, ...body }) => ({
        url: `/merchants/${merchant_id}/callback-url`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: [ 'marchant' ],
    }),
    startKYB: builders.mutation<
      object,
      Partial<KYBFormField[ 'business_info' ]> & { merchant_id: string }
    >({
      query: ({ merchant_id, ...body }) => ({
        url: `/merchants/${merchant_id}/kyb`,
        method: 'PUT',
        body,
      }),
    }),
  }),
});

interface CallbackForm {
  callback_url: string;
  sandbox_callback_url?: string;
  merchant_id: string;
}

export const {
  useAddMarchantAddressMutation,
  useAddMarchantShareholderMutation,
  useCreateMarchantMutation,
  useGetMerchantUsersQuery,
  useLazyGetMerchantUsersQuery,
  useGetMerchantsQuery,
  useLazyGetMerchantsQuery,
  useGetMerchantByIdQuery,
  useLazyGetMerchantByIdQuery,
  useGetMerchantAddressQuery,
  useLazyGetMerchantAddressQuery,
  useGetMarchantShareholderQuery,
  useLazyGetMarchantShareholderQuery,
  useAddMerchantDocumentsMutation,
  useGetMerchantDocumentsQuery,
  useLazyGetMerchantDocumentsQuery,
  useDeleteDocumentMutation,
  useInviteAdminMutation,
  useEditCallbackURLMutation,
  useGetInvitedQuery,
  useLazyGetInvitedQuery,
  useStartKYBMutation,
  useAddMarchantShareholderKYBMutation,
} = marchantEndpoints;

interface InvitePayload {
  email: string;
  merchant_id: string;
  role_id: string;
}
