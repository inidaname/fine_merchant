import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface NotifyState {
  shouldNotify?: boolean;
  isJustLoggedIn?: boolean;
}

const initialState: NotifyState = {
  shouldNotify: false,
  isJustLoggedIn: false,
};

const notifyVerifyLogin = createSlice({
  initialState,
  name: 'notify-verification',
  reducers: {
    setNotification: (state, action: PayloadAction<NotifyState>) => {
      const { shouldNotify, isJustLoggedIn } = action.payload;
      if (isJustLoggedIn !== undefined) state.isJustLoggedIn = isJustLoggedIn;
      if (shouldNotify !== undefined) state.shouldNotify = shouldNotify;
    },
    resetNotification: (state) => {
      state.isJustLoggedIn = initialState.isJustLoggedIn;
      state.shouldNotify = initialState.shouldNotify;
    },
  },
});

export const { resetNotification, setNotification } = notifyVerifyLogin.actions;

export default notifyVerifyLogin.reducer;
