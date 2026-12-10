import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [
    {
      id: 1,
      name: "Іван Петренко",
      email: "ivan@example.com",
    },
    {
      id: 2,
      name: "Марія Коваль",
      email: "maria@example.com",
    },
    {
      id: 3,
      name: "Олександр Шевченко",
      email: "alex@example.com",
    },
  ],
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.users.push({
        id: Date.now(),
        name: action.payload.name,
        email: action.payload.email,
      });
    },

    removeUser: (state, action) => {
      state.users = state.users.filter((user) => user.id !== action.payload);
    },
  },
});

export const { addUser, removeUser } = usersSlice.actions;

export const selectUsers = (state) => state.users.users;

export default usersSlice.reducer;
