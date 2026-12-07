import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PriorityFilter, StatusFilter, TicketFilters } from "@/types/ticket";

const initialState: TicketFilters = {
  search: "",
  status: "all",
  priority: "all",
};

const ticketSlice = createSlice({
  name: "ticketUi",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setStatusFilter(state, action: PayloadAction<StatusFilter>) {
      state.status = action.payload;
    },
    setPriorityFilter(state, action: PayloadAction<PriorityFilter>) {
      state.priority = action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setSearch, setStatusFilter, setPriorityFilter, resetFilters } =
  ticketSlice.actions;

export default ticketSlice.reducer;
