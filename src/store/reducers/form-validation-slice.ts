import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ValidationSlice {
  isValid?: boolean;
}

const initialState: ValidationSlice = { isValid: false };

const formValidationSlice = createSlice({
  name: "validation",
  initialState,
  reducers: {
    setValidation: (state, action: PayloadAction<ValidationSlice>) => {
      state.isValid = action.payload.isValid;
    },
    clearValidation: (state) => {
      state.isValid = false;
    },
  },
});

export const { clearValidation, setValidation } = formValidationSlice.actions;

export default formValidationSlice.reducer;
