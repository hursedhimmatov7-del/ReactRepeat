import { configureStore } from "@reduxjs/toolkit";
import { usersApi } from "./users";
import { todoApi } from "./todo";

export const store = configureStore({
  reducer: {
    [usersApi.reducerPath]: usersApi.reducer,
    [todoApi.reducerPath]: todoApi.reducer,
  },

  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(usersApi.middleware, todoApi.middleware),
});