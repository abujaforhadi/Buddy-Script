import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./features/auth/authSlice";
import postReducer from "./features/post/postSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      posts: postReducer,
    },
  });
};