import { configureStore } from "@reduxjs/toolkit";
import bookingReducer from "./slices/bookingSlice";
import uiReducer from "./slices/uiSlice";

export const store = configureStore({
  reducer: {
    booking: bookingReducer,
    ui: uiReducer,
  },
});
