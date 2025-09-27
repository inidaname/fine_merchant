import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FormDatas {
  business_details?: MerchantInput | null;
  address?: Omit<AddressInput, 'merchantId'> | null;
  // business_document?: object | null;
  shareholder?: Omit<ShareholderInput, 'merchantId'> | null;
}

const initialState: FormDatas = {
  address: null,
  business_details: null,
  // business_document: null,
  shareholder: null,
};

const formDatasSlice = createSlice({
  name: 'business_form_datas',
  initialState,
  reducers: {
    setFormData: (state, action: PayloadAction<FormDatas>) => {
      const { address, business_details, /* business_document, */ shareholder } = action.payload;

      if (address !== undefined) state.address = address;
      if (business_details !== undefined) state.business_details = business_details;
      // if (business_document !== undefined)
      //   state.business_document = business_document;
      if (shareholder !== undefined) state.shareholder = shareholder;
    },
    clearFormData: (state) => {
      state.address = null;
      state.business_details = null;
      // state.business_document = null;
      state.shareholder = null;
    },
  },
});

export const { clearFormData, setFormData } = formDatasSlice.actions;

export default formDatasSlice.reducer;
