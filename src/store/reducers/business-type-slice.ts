import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface BusinessType {
  business_type: 'registered' | 'unregistered';
}

const initialState: BusinessType = { business_type: 'registered' };

const businessTypeSlice = createSlice({
  name: 'businessType',
  initialState,
  reducers: {
    setBusinessType: (state, actions: PayloadAction<BusinessType>) => {
      state.business_type = actions.payload.business_type;
    },
  },
});

export const { setBusinessType } = businessTypeSlice.actions;

export default businessTypeSlice.reducer;
