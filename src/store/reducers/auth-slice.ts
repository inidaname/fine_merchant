import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { logoutSession } from '@utils/session-manager';

const initialState: AuthState = { token: null, user: null };

const authSlice = createSlice({
  name: 'token',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<AuthState>) => {
      const { token, user } = action.payload;
      state.token = token;
      state.user = user;
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      logoutSession();
    },
  },
});

export const { logout, setCredentials } = authSlice.actions;

export default authSlice.reducer;
