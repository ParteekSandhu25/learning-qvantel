import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  input: "",
};

const palindromeSlice = createSlice({
  name: "palindrome",
  initialState,
  reducers: {
    setInput: (state, action) => {
      state.input = action.payload;
    },
  },
});

export const { setInput } = palindromeSlice.actions;
export default palindromeSlice.reducer;
