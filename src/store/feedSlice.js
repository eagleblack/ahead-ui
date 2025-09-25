// feedSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";

// ✅ Fetch recent 20 posts with user + like status
export const fetchPosts = createAsyncThunk(
  "feed/fetchPosts",
  async (_, { rejectWithValue }) => {
    try {
      const user = auth().currentUser;

      const snapshot = await firestore()
        .collection("posts")
        .orderBy("createdAt", "desc")
        .limit(20)
        .get();

      const posts = await Promise.all(
        snapshot.docs.map(async (doc) => {
          const data = doc.data();

          // 1️⃣ Fetch author details
          let userData = {};
          try {
            if (data.userId) {
              const userDoc = await firestore()
                .collection("users")
                .doc(data.userId)
                .get();
              if (userDoc.exists) {
                userData = userDoc.data();
              }
            }
          } catch (err) {
            console.warn("User fetch failed for post:", doc.id, err);
          }

          // 2️⃣ Check like status
          let likedByCurrentUser = false;
          try {
            if (user) {
              const likeDoc = await firestore()
                .collection("posts")
                .doc(doc.id)
                .collection("likes")
                .doc(user.uid)
                .get();

              // Fix: handle both Web SDK (function) and RN Firebase (boolean)
              likedByCurrentUser =
                typeof likeDoc.exists === "function"
                  ? likeDoc.exists() // Web SDK
                  : likeDoc.exists; // RN Firebase
            }
          } catch (err) {
            console.warn("Like check failed for post:", doc.id, err);
          }

          return {
            id: doc.id,
            ...data,
            totalLikes: data.totalLikes > 0 ? data.totalLikes : 0, // prevent negative
            likedByCurrentUser,
            user: {   
              name: userData.name || "Anonymous",
              avatar: userData.profilePic || "https://i.pravatar.cc/150",
              tagline: userData.profileTitle || "",
            },
          };
        })
      );
      console.log(posts)
      return posts;
    } catch (err) {
      console.error("Error fetching posts:", err);
      return rejectWithValue(err.message || "Failed to fetch posts");
    }
  },
  {
    // 🚫 Prevent duplicate fetches
    condition: (_, { getState }) => {
      const { feed } = getState();
      if (feed.loading) return false;
    },
  }
);

// ✅ Toggle like/unlike in Firestore
export const toggleLike = createAsyncThunk(
  "feed/toggleLike",
  async (post, { rejectWithValue }) => {
    try {
      const user = auth().currentUser;
      if (!user) throw new Error("User not authenticated");

      const postRef = firestore().collection("posts").doc(post.id);
      const likeRef = postRef.collection("likes").doc(user.uid);

      const likeDoc = await likeRef.get();

      if (
        (typeof likeDoc.exists === "function" && likeDoc.exists()) ||
        (typeof likeDoc.exists === "boolean" && likeDoc.exists)
      ) {
        // Unlike
        await likeRef.delete();
        await postRef.update({
          totalLikes: firestore.FieldValue.increment(-1),
        });
        return { postId: post.id, liked: false };
      } else {
        // Like
        await likeRef.set({
          createdAt: firestore.FieldValue.serverTimestamp(),
        });
        await postRef.update({
          totalLikes: firestore.FieldValue.increment(1),
        });
        return { postId: post.id, liked: true };
      }
    } catch (err) {
      console.error("Error toggling like:", err);
      return rejectWithValue(err.message || "Failed to toggle like");
    }
  }
);

const feedSlice = createSlice({
  name: "feed",
  initialState: {
    posts: [],
    loading: false,
    error: null,
  },
  reducers: {
    // ⚡ Optimistic like toggle
    toggleLikeOptimistic: (state, action) => {
      const { postId } = action.payload;
      const post = state.posts.find((p) => p.id === postId);
      if (post) {
        if (post.likedByCurrentUser) {
          post.likedByCurrentUser = false;
          if (post.totalLikes > 0) post.totalLikes -= 1; // prevent going negative
        } else {
          post.likedByCurrentUser = true;
          post.totalLikes += 1;
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch posts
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
      // Server confirms toggleLike
      .addCase(toggleLike.fulfilled, (state, action) => {
        const { postId, liked } = action.payload;
        const post = state.posts.find((p) => p.id === postId);
        if (post) {
          post.likedByCurrentUser = liked;
          if (post.totalLikes < 0) post.totalLikes = 0; // clamp at 0
        }
      })
      .addCase(toggleLike.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { toggleLikeOptimistic } = feedSlice.actions;
export default feedSlice.reducer;
