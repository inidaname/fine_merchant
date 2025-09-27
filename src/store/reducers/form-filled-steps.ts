import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface FilledSteps {
  filledSteps: (keyof BusinessLayout)[];
}

const initialState: FilledSteps = {
  filledSteps: [],
};

const formFilledSteps = createSlice({
  name: "filledSteps",
  initialState,
  reducers: {
    setFilledStates: (state, action: PayloadAction<FilledSteps>) => {
      state.filledSteps = action.payload.filledSteps;
    },
    clearFilledSteps: (state) => {
      state.filledSteps = [];
    },
  },
});

export const { clearFilledSteps, setFilledStates } = formFilledSteps.actions;

export default formFilledSteps.reducer;
