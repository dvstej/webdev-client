
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { count: 7 },

  reducers: {
    // Textbook Example
    up: (state) => {
      state.count += 1;
    },

    down: (state) => {
      state.count -= 1;
    },

    // On Your Own
    resetMyCounter: (state) => {
      state.count = 7;
    },

    // With AI
    reset: (state) => {
      state.count = 7;
    },
  },
});

export const {
  up,
  down,
  resetMyCounter,
  reset,
} = counterSlice.actions;

export default counterSlice.reducer;
