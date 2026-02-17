// store.js
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "../lib/storage";

import rtnSlice from "./rtnSlice.js";
import applicationSlice from "./applicationSlice.js";
import authSlice from "./authSlice.js";
import jobSlice from "./jobSlice.js";
import chatSlice from "./chatSlice.js";
import paymentSlice from "./paymentSlice.js";
import adminSlice from "./adminSlice.js";

const persistConfig = {
  key: "my_current_project",
  version: 1,
  storage,
};

const rootReducer = combineReducers({
  auth: authSlice,
  job: jobSlice,
  application: applicationSlice,
  realTimeNotification: rtnSlice,
  chat: chatSlice,
  payment: paymentSlice,
  admin : adminSlice,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
