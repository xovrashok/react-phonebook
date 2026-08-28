import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "",
  category: "all",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    changeFilter(state, action) {
      state.name = action.payload;
    },
    changeCategory(state, action) {
      state.category = action.payload;
    },
  },
});

export const { changeFilter, changeCategory } = filtersSlice.actions;
export const filtersReducer = filtersSlice.reducer;
