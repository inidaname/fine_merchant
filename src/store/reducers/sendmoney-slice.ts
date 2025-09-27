import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SendMoneySlice {
  status: null | 'loading' | 'success' | 'error';
}

const initialState: SendMoneySlice = { status: null };

const sendMoneySlice = createSlice({
  initialState,
  name: 'sendMoney',
  reducers: {
    setSendStatus: function (state, action: PayloadAction<SendMoneySlice>) {
      state.status = action.payload.status;
    },
    clearSendStatus: function (state) {
      state.status = null;
    },
  },
});

export const { clearSendStatus, setSendStatus } = sendMoneySlice.actions;

export default sendMoneySlice.reducer;
