import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface STEPS {
  step: null | keyof BusinessLayout;
  next: null | keyof BusinessLayout;
  previous: null | keyof BusinessLayout;
}

const initialState: STEPS = { step: null, next: null, previous: null };

const businessStepSlice = createSlice({
  name: "business_step",
  initialState,
  reducers: {
    setStep: (state, action: PayloadAction<STEPS>) => {
      state.step = action.payload.step;
      state.next = action.payload.next;
      state.previous = action.payload.previous;
    },
    clearStep: (state) => {
      state.step = null;
      state.next = null;
      state.previous = null;
    },
  },
});

export const { clearStep, setStep } = businessStepSlice.actions;

export default businessStepSlice.reducer;
