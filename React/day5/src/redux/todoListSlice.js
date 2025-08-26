import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchTodoList = createAsyncThunk(
  "todos/fetchTodoList",
  async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    if (!response.ok) {
      throw new Error("Some problem occured not able to fetch the Todo!!");
    }
    const data = response.json();

    return data;
  }
);

const initialState = {
  todos: [],
  status: "nothing",
  error: null,
};

const todoListSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodoList.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTodoList.fulfilled, (state, action) => {
        (state.status = "succeeded"), (state.items = action.payload);
      })
      .addCase(fetchTodoList.rejected, (state, action) => {
        (state.status = "failed"), (state.error = action.error.message);
      });
  },
});

export default todoListSlice.reducer;
