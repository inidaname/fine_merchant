import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { AddressFormInput, MerchantInputForm, ShareholderFormInput } from '@constant/data-type';

interface BusinessDetail {
  businessDetail?: typeof MerchantInputForm;
  addressDetail?: typeof AddressFormInput;
  shareholderDetail?: typeof ShareholderFormInput;
}

const initialState: BusinessDetail = {
  businessDetail: MerchantInputForm,
  addressDetail: AddressFormInput,
  shareholderDetail: ShareholderFormInput,
};

const businessFormSlice = createSlice({
  name: 'business_data',
  initialState,
  reducers: {
    setDetails: (state, action: PayloadAction<BusinessDetail>) => {
      if (action.payload.businessDetail !== undefined)
        state.businessDetail = action.payload.businessDetail;
      if (action.payload.addressDetail !== undefined)
        state.addressDetail = action.payload.addressDetail;
      if (action.payload.shareholderDetail !== undefined)
        state.shareholderDetail = action.payload.shareholderDetail;
    },
    clearDetail: (state) => {
      state.businessDetail = MerchantInputForm;
      state.addressDetail = AddressFormInput;
      state.shareholderDetail = ShareholderFormInput;
    },
  },
});

export const { clearDetail, setDetails } = businessFormSlice.actions;

export default businessFormSlice.reducer;
