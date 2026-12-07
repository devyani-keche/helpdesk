"use client";

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import {
  setPriorityFilter,
  setSearch,
  setStatusFilter,
} from "@/features/tickets/ticketSlice";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import type { PriorityFilter, StatusFilter } from "@/types/ticket";

export function TicketFilters() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.ticketUi);

  return (
    <section
      aria-label="Search and filters"
      className="grid gap-3 md:grid-cols-3"
    >
      <Input
        id="ticket-search"
        name="search"
        label="Search"
        placeholder="Search by title or requester"
        value={filters.search}
        onChange={(event) => dispatch(setSearch(event.target.value))}
      />
      <Select
        id="status-filter"
        name="status"
        label="Status"
        value={filters.status}
        onChange={(event) =>
          dispatch(setStatusFilter(event.target.value as StatusFilter))
        }
      >
        <option value="all">All</option>
        <option value="open">Open</option>
        <option value="in-progress">In Progress</option>
        <option value="resolved">Resolved</option>
      </Select>
      <Select
        id="priority-filter"
        name="priority"
        label="Priority"
        value={filters.priority}
        onChange={(event) =>
          dispatch(setPriorityFilter(event.target.value as PriorityFilter))
        }
      >
        <option value="all">All</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </Select>
    </section>
  );
}
