import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { DemoRole } from "@/types/ticket";

export interface SessionState {
  role: DemoRole | null;
  displayName: string;
  toast: string | null;
}

export const SESSION_STORAGE_KEY = "helpdesk-demo-session";

const initialState: SessionState = {
  role: null,
  displayName: "",
  toast: null,
};

const sessionSlice = createSlice({
  name: "session",
  initialState,
  reducers: {
    hydrateSession(
      state,
      action: PayloadAction<Pick<SessionState, "role" | "displayName">>,
    ) {
      state.role = action.payload.role;
      state.displayName = action.payload.displayName;
    },
    enterAsRequester(state, action: PayloadAction<string>) {
      state.role = "requester";
      state.displayName = action.payload;
      state.toast = `Signed in as ${action.payload} (requester demo)`;
    },
    enterAsAgent(state, action: PayloadAction<string>) {
      state.role = "agent";
      state.displayName = action.payload;
      state.toast = `Signed in as ${action.payload} (agent demo)`;
    },
    clearSession() {
      return initialState;
    },
    showToast(state, action: PayloadAction<string>) {
      state.toast = action.payload;
    },
    clearToast(state) {
      state.toast = null;
    },
  },
});

export const {
  hydrateSession,
  enterAsRequester,
  enterAsAgent,
  clearSession,
  showToast,
  clearToast,
} = sessionSlice.actions;

export default sessionSlice.reducer;
