"use client";

import { Card } from "@/components/ui/Card";
import { setStatusFilter } from "@/features/tickets/ticketSlice";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import type { StatusFilter, TicketCounts } from "@/types/ticket";

const items: {
  key: keyof TicketCounts;
  label: string;
  filter: StatusFilter;
}[] = [
  { key: "total", label: "Total", filter: "all" },
  { key: "open", label: "Open", filter: "open" },
  { key: "inProgress", label: "In Progress", filter: "in-progress" },
  { key: "resolved", label: "Resolved", filter: "resolved" },
];

export function SummaryCards({ counts }: { counts: TicketCounts }) {
  const dispatch = useAppDispatch();
  const active = useAppSelector((state) => state.ticketUi.status);

  return (
    <section
      aria-label="Ticket summary"
      className="grid grid-cols-2 gap-3 lg:grid-cols-4"
    >
      {items.map((item) => {
        const selected = active === item.filter;
        return (
          <button
            key={item.key}
            type="button"
            onClick={() => dispatch(setStatusFilter(item.filter))}
            className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <Card
              className={`transition ${
                selected
                  ? "border-blue-700 ring-2 ring-blue-700"
                  : "hover:border-slate-400"
              }`}
            >
              <p className="text-sm text-slate-600">{item.label}</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">
                {counts[item.key]}
              </p>
              <p className="mt-1 text-xs text-slate-500">Click to filter</p>
            </Card>
          </button>
        );
      })}
    </section>
  );
}
