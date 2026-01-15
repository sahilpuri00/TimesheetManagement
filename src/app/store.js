import { configureStore } from "@reduxjs/toolkit";
import timesheetReducer from "../features/timesheets/timesheetSlice";

export const store = configureStore({
  reducer: {
    timesheets: timesheetReducer
  }
});
