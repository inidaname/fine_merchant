import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface InviteState {
  inviteCode: string | null;
}

const initialState: InviteState = {
  inviteCode: null,
};

const inviteSlice = createSlice({
  name: 'invite',
  initialState,
  reducers: {
    setInviteCode(state, action: PayloadAction<string>) {
      state.inviteCode = action.payload;
    },
    clearInviteCode(state) {
      state.inviteCode = null;
    },
  },
});

export const { setInviteCode, clearInviteCode } = inviteSlice.actions;

export default inviteSlice.reducer;
