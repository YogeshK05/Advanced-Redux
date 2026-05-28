import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: { cartIsVisilbe: false },
  reducers: {
    toggle(state) {
      state.cartIsVisilbe = !state.cartIsVisilbe;
    },
  },
});

export const uiActions = uiSlice.actions;

export default uiSlice;
