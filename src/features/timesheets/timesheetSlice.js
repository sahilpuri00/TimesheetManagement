import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  timesheets: []
};

const timesheetSlice = createSlice({
  name: "timesheets",
  initialState,
  reducers: {
    addDraft(state, action) {
      state.timesheets.push(action.payload);
    },
    submit(state, action) {
      const ts = state.timesheets.find(t => t.id === action.payload);
      if (ts) ts.status = "Submitted";
    },
    approve(state, action) {
      const ts = state.timesheets.find(t => t.id === action.payload);
      if (ts) ts.status = "Approved";
    },
    reject(state, action) {
      const ts = state.timesheets.find(t => t.id === action.payload.id);
      if (ts) {
        ts.status = "Rejected";
        ts.comment = action.payload.comment;
      }
    }
  }
});

export const { addDraft, submit, approve, reject } =
  timesheetSlice.actions;

export default timesheetSlice.reducer;
