import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: "User Logged out",
  message: "",
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state) => {
      state.status = "User Logged in";
      state.message = "Login Successfully";
    },
    logout: (state) => {
      state.status = "User Logged out";
      state.message = "Logout Successfully";
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
