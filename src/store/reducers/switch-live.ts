import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SwitchState {
  environment: 'SANDBOX' | 'LIVE' | null;
}

const initialState: SwitchState = { environment: null };

const switchLiveSlice = createSlice({
  initialState,
  name: 'swtch-env',
  reducers: {
    setEnvState: (state, action: PayloadAction<SwitchState>) => {
      const { environment } = action.payload;
      state.environment = environment;
    },

    clearEnvState: (state) => {
      state.environment = null;
    },
  },
});

export const { clearEnvState, setEnvState } = switchLiveSlice.actions;

export default switchLiveSlice.reducer;
