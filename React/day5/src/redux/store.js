import { configureStore } from "@reduxjs/toolkit";
import userListReducer from "./userListSlice";
import todoListReducer from "./todoListSlice";

export const Store = configureStore({
  reducer: {
    users: userListReducer,
    todos: todoListReducer,
  },
});
