import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
export const fetchUserList = createAsyncThunk(
  "users/fetchUserList",
  async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Some problem occured not able to fetch the data!!");
    }

    const data = await response.json();

    return data;
  }
);

const initialState = {
  items: [],
  status: "nothing",
  error: null,
};

const userListSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserList.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUserList.fulfilled, (state, action) => {
        (state.status = "succeeded"), (state.items = action.payload);
      })
      .addCase(fetchUserList.rejected, (state, action) => {
        (state.status = "failed"), (state.error = action.error.message);
      });
  },
});
export default userListSlice.reducer;
