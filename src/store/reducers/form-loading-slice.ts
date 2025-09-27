import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LoadingSlice {
  isLoading?: boolean;
}

const initialState: LoadingSlice = { isLoading: false };

const formLoadingSlice = createSlice({
  name: 'form_loading',
  initialState,
  reducers: {
    setIsLoading: (state, action: PayloadAction<LoadingSlice>) => {
      state.isLoading = action.payload.isLoading;
    },
    clearLoading: (state) => {
      state.isLoading = false;
    },
  },
});

export const { clearLoading, setIsLoading } = formLoadingSlice.actions;

export default formLoadingSlice.reducer;
