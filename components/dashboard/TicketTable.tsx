import Link from "next/link";
import { PriorityBadge, StatusBadge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/tickets/format";
import type { Ticket, TicketStatus } from "@/types/ticket";

const nextStatus: Record<TicketStatus, TicketStatus | null> = {
  open: "in-progress",
  "in-progress": "resolved",
  resolved: null,
};

const actionLabel: Record<TicketStatus, string> = {
  open: "Start",
  "in-progress": "Resolve",
  resolved: "Done",
};

export function TicketTable({
  tickets,
  showQuickActions = false,
  pendingId,
  onStatusChange,
}: {
  tickets: Ticket[];
  showQuickActions?: boolean;
  pendingId?: string;
  onStatusChange?: (id: string, status: TicketStatus) => void;
}) {
  return (
    <>
      <div className="hidden overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm md:block">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 font-semibold text-slate-700">ID</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Title</th>
              <th className="px-4 py-3 font-semibold text-slate-700">
                Requester
              </th>
              <th className="px-4 py-3 font-semibold text-slate-700">
                Priority
              </th>
              <th className="px-4 py-3 font-semibold text-slate-700">Status</th>
              <th className="px-4 py-3 font-semibold text-slate-700">Updated</th>
              <th className="px-4 py-3 font-semibold text-slate-700">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {tickets.map((ticket) => {
              const upcoming = nextStatus[ticket.status];
              return (
                <tr key={ticket.id} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-600">
                    {ticket.id}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {ticket.title}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{ticket.requester}</td>
                  <td className="px-4 py-3">
                    <PriorityBadge priority={ticket.priority} />
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={ticket.status} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                    {formatDate(ticket.updatedAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {showQuickActions && upcoming ? (
                        <button
                          type="button"
                          disabled={pendingId === ticket.id}
                          onClick={() => onStatusChange?.(ticket.id, upcoming)}
                          className="text-xs font-semibold text-blue-800 hover:underline disabled:opacity-50"
                        >
                          {pendingId === ticket.id
                            ? "Saving…"
                            : actionLabel[ticket.status]}
                        </button>
                      ) : null}
                      <Link
                        href={`/tickets/${ticket.id}`}
                        className="font-medium text-blue-700 underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                      >
                        Details
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ul className="space-y-3 md:hidden">
        {tickets.map((ticket) => {
          const upcoming = nextStatus[ticket.status];
          return (
            <li
              key={ticket.id}
              className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-slate-500">{ticket.id}</p>
                  <h2 className="mt-1 text-base font-semibold text-slate-900">
                    {ticket.title}
                  </h2>
                </div>
                <StatusBadge status={ticket.status} />
              </div>
              <p className="mt-2 text-sm text-slate-700">{ticket.requester}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <PriorityBadge priority={ticket.priority} />
                <span className="text-xs text-slate-500">
                  Updated {formatDate(ticket.updatedAt)}
                </span>
              </div>
              <div className="mt-3 flex gap-3">
                {showQuickActions && upcoming ? (
                  <button
                    type="button"
                    disabled={pendingId === ticket.id}
                    onClick={() => onStatusChange?.(ticket.id, upcoming)}
                    className="text-sm font-semibold text-blue-800"
                  >
                    {actionLabel[ticket.status]}
                  </button>
                ) : null}
                <Link
                  href={`/tickets/${ticket.id}`}
                  className="text-sm font-medium text-blue-700 underline-offset-2 hover:underline"
                >
                  View details
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
