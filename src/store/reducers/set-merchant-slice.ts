import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface MerchantState {
  merchant: MerchantListedData | null;
  liveMerchant?: MerchantListedData | null;
}

const initialState: MerchantState = { merchant: null };

const merchantState = createSlice({
  initialState,
  name: "selected_merchant",
  reducers: {
    setSelectedMerchant: (state, action: PayloadAction<MerchantState>) => {
      const { merchant } = action.payload;
      state.merchant = merchant;
    },
    setPreviouMerchant: (state, action: PayloadAction<MerchantState>) => {
      const { merchant, liveMerchant } = action.payload;
      state.merchant = merchant;
      state.liveMerchant = liveMerchant;
    },

    clearSelectedMerchant: (state) => {
      state.merchant = null;
      state.liveMerchant = null;
    },
  },
});

export const { clearSelectedMerchant, setSelectedMerchant } =
  merchantState.actions;

export default merchantState.reducer;
