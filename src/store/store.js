import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { combineReducers } from "redux";

import userReducer from "./userSlice";
import feedReducer from "./feedSlice"; // 👈 import feed slice
import userPostsSlice from "./userPostsSlice"; // 👈 import feed slice



const persistConfig = {
  key: "root",
  storage: AsyncStorage,
   whitelist: ["user"], // only persist user slice
};

const rootReducer = combineReducers({
  user: userReducer,
  feed: feedReducer, // 👈 add feed slice here
  userPosts:userPostsSlice,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // required for redux-persist
    }),
});

export const persistor = persistStore(store);
