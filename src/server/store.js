import { configureStore } from "@reduxjs/toolkit";
import { serverAPI } from "./request/serverAPI";

import authSlice from "./slice/authSlice";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    [serverAPI.reducerPath]: serverAPI.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([serverAPI.middleware]),
});
