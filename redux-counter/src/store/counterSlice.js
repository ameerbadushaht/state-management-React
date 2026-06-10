// src/store/counterSlice.js
// Define state, reducers, and actions.
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  count: 0,
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.count += 1; // Immer allows direct state mutation
    },
    decrement: (state) => {
      state.count -= 1;
    },
    reset: (state) => {
      state.count = 0;
    },
  },
});




export const { increment, decrement, reset } = counterSlice.actions;
export default counterSlice.reducer;
