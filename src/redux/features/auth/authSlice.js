import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import { API_URL } from "@/config/api";

// Register
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `${API_URL}/auth/register`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        return rejectWithValue(
          result.message || "Registration failed"
        );
      }

      if (result.data?.token) {
        localStorage.setItem(
          "accessToken",
          result.data.token
        );
      }

      if (result.data?.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(result.data.user)
        );
      }

      return result.data;
    } catch (error) {
      return rejectWithValue(
        error.message || "Something went wrong"
      );
    }
  }
);

// Login
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `${API_URL}/auth/login`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        return rejectWithValue(
          result.message || "Login failed"
        );
      }

      if (result.data?.token) {
        localStorage.setItem(
          "accessToken",
          result.data.token
        );
      }

      if (result.data?.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(result.data.user)
        );
      }

      return result.data;
    } catch (error) {
      return rejectWithValue(
        error.message || "Something went wrong"
      );
    }
  }
);

const initialState = {
  user: null,
  token: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },

    clearUser: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
    },

    clearAuthError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(
        registerUser.fulfilled,
        (state, action) => {
          state.loading = false;

          state.user =
            action.payload?.user || null;

          state.token =
            action.payload?.token || null;
        }
      )

      .addCase(
        registerUser.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload ||
            "Registration failed";
        }
      )

      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(
        loginUser.fulfilled,
        (state, action) => {
          state.loading = false;

          state.user =
            action.payload?.user || null;

          state.token =
            action.payload?.token || null;
        }
      )

      .addCase(
        loginUser.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload || "Login failed";
        }
      );
  },
});

export const {
  setUser,
  clearUser,
  clearAuthError,
} = authSlice.actions;

export default authSlice.reducer;