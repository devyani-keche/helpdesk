import { priorityLabel, statusLabel } from "@/lib/tickets/format";
import type { TicketPriority, TicketStatus } from "@/types/ticket";

const statusClasses: Record<TicketStatus, string> = {
  open: "bg-sky-100 text-sky-900",
  "in-progress": "bg-amber-100 text-amber-900",
  resolved: "bg-emerald-100 text-emerald-900",
};

const priorityClasses: Record<TicketPriority, string> = {
  low: "bg-slate-100 text-slate-800",
  medium: "bg-orange-100 text-orange-900",
  high: "bg-rose-100 text-rose-900",
};

export function StatusBadge({ status }: { status: TicketStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusClasses[status]}`}
    >
      {statusLabel(status)}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: TicketPriority }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${priorityClasses[priority]}`}
    >
      {priorityLabel(priority)}
    </span>
  );
}
