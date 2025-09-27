import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AccountWalletSlice {
  item: AccountWalletData | null;
}

const initialState: AccountWalletSlice = { item: null };

const accountWalletSlice = createSlice({
  initialState,
  name: 'account-wallet',
  reducers: {
    setAcctWalletItem: (state, action: PayloadAction<AccountWalletSlice>) => {
      const { item } = action.payload;
      state.item = item;
    },
    clearAcctWalletItem: (state) => {
      state.item = initialState.item;
    },
  },
});

export const { clearAcctWalletItem, setAcctWalletItem } = accountWalletSlice.actions;

export default accountWalletSlice.reducer;
