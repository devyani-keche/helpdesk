import { configureStore } from "@reduxjs/toolkit";
import sessionReducer from "@/features/session/sessionSlice";
import ticketReducer from "@/features/tickets/ticketSlice";

export const store = configureStore({
  reducer: {
    ticketUi: ticketReducer,
    session: sessionReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
