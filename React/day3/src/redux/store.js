import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice"; // ✅ import default reducer
import authReducer from "./authSlice";
import palindromeReducer from "./palindromeSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authReducer,
    palindrome: palindromeReducer,
  },
});
