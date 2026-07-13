import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import { API_URL } from "@/config/api";

const getHeaders = () => {
  if (typeof window === "undefined") {
    return {};
  }

  const token = localStorage.getItem("accessToken");

  return token
    ? {
        Authorization: `Bearer ${token}`,
      }
    : {};
};

// Fetch Posts
export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/posts`, {
        credentials: "include",
        headers: getHeaders(),
      });

      const result = await response.json();

      if (!response.ok) {
        return rejectWithValue(
          result.message || "Failed to fetch posts"
        );
      }

      return result.data?.posts || [];
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Create Post
export const createPost = createAsyncThunk(
  "posts/createPost",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: "POST",
        credentials: "include",
        headers: getHeaders(),
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        return rejectWithValue(
          result.message || "Post creation failed"
        );
      }

      return result.data?.post || result.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Toggle Post Like
export const togglePostLike = createAsyncThunk(
  "posts/togglePostLike",
  async (postId, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `${API_URL}/likes/post/${postId}/toggle`,
        {
          method: "POST",
          credentials: "include",
          headers: getHeaders(),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        return rejectWithValue(
          result.message || "Like failed"
        );
      }

      return {
        postId,
        ...result.data,
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Delete Post
export const deletePost = createAsyncThunk(
  "posts/deletePost",
  async (postId, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `${API_URL}/posts/${postId}`,
        {
          method: "DELETE",
          credentials: "include",
          headers: getHeaders(),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        return rejectWithValue(
          result.message || "Failed to delete post"
        );
      }

      return postId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  posts: [],
  loading: false,
  posting: false,
  deletingPostId: null,
  error: null,
};

const postSlice = createSlice({
  name: "posts",

  initialState,

  reducers: {
    incrementCommentCount: (state, action) => {
      const post = state.posts.find(
        (item) => item._id === action.payload
      );

      if (post) {
        post.commentCount =
          (post.commentCount || 0) + 1;
      }
    },

    decrementCommentCount: (state, action) => {
      const post = state.posts.find(
        (item) => item._id === action.payload
      );

      if (post) {
        post.commentCount = Math.max(
          (post.commentCount || 0) - 1,
          0
        );
      }
    },

    clearPostError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Fetch Posts
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })

      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create Post
      .addCase(createPost.pending, (state) => {
        state.posting = true;
        state.error = null;
      })

      .addCase(createPost.fulfilled, (state, action) => {
        state.posting = false;

        state.posts.unshift(action.payload);
      })

      .addCase(createPost.rejected, (state, action) => {
        state.posting = false;
        state.error = action.payload;
      })

      // Toggle Like
      .addCase(togglePostLike.rejected, (state, action) => {
        state.error = action.payload;
      })

      .addCase(togglePostLike.fulfilled, (state, action) => {
        const post = state.posts.find(
          (item) =>
            item._id === action.payload.postId
        );

        if (post) {
          post.isLiked = action.payload.isLiked;

          if (
            typeof action.payload.likeCount === "number"
          ) {
            post.likeCount = action.payload.likeCount;
          } else {
            post.likeCount = action.payload.isLiked
              ? (post.likeCount || 0) + 1
              : Math.max((post.likeCount || 0) - 1, 0);
          }
        }
      })

      // Delete Post
      .addCase(deletePost.pending, (state, action) => {
        state.deletingPostId = action.meta.arg;
        state.error = null;
      })

      .addCase(deletePost.fulfilled, (state, action) => {
        state.deletingPostId = null;

        state.posts = state.posts.filter(
          (post) => post._id !== action.payload
        );
      })

      .addCase(deletePost.rejected, (state, action) => {
        state.deletingPostId = null;
        state.error = action.payload;
      });
  },
});

export const {
  incrementCommentCount,
  decrementCommentCount,
  clearPostError,
} = postSlice.actions;

export default postSlice.reducer;