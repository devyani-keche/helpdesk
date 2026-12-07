"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Header } from "@/components/dashboard/Header";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { TicketFilters } from "@/components/dashboard/TicketFilters";
import { TicketTable } from "@/components/dashboard/TicketTable";
import { EmptyState } from "@/components/ui/EmptyState";
import { showToast } from "@/features/session/sessionSlice";
import {
  useTicketsQuery,
  useUpdateAnyTicketMutation,
} from "@/lib/query/hooks";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { countTicketsByStatus, filterTickets } from "@/lib/tickets/filter";
import type { TicketStatus } from "@/types/ticket";

export function DashboardClient() {
  const router = useRouter();
  const session = useAppSelector((state) => state.session);
  const filters = useAppSelector((state) => state.ticketUi);
  const dispatch = useAppDispatch();
  const { data, isPending, isError, refetch, isFetching } = useTicketsQuery();
  const updateMutation = useUpdateAnyTicketMutation();
  const tickets = data ?? [];
  const counts = countTicketsByStatus(tickets);
  const visibleTickets = filterTickets(tickets, filters);

  useEffect(() => {
    if (session.role === "requester") {
      router.replace("/portal");
    }
  }, [session.role, router]);

  function handleStatusChange(id: string, status: TicketStatus) {
    updateMutation.mutate(
      { id, input: { status } },
      {
        onSuccess: () => dispatch(showToast(`Updated ${id} to ${status}`)),
      },
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6">
        <SummaryCards counts={counts} />
        <TicketFilters />

        {isPending ? (
          <p className="rounded-lg border border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-600">
            Loading tickets…
          </p>
        ) : null}

        {isError ? (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-6 text-center">
            <p className="text-sm text-rose-800">
              Tickets could not be loaded. Please try again.
            </p>
            <button
              type="button"
              onClick={() => void refetch()}
              className="mt-3 text-sm font-medium text-rose-900 underline"
            >
              Retry
            </button>
          </div>
        ) : null}

        {!isPending && !isError && visibleTickets.length === 0 ? (
          <EmptyState
            title="No tickets match these filters"
            description="Click a summary card or clear search. Demo data resets when the server restarts."
          />
        ) : null}

        {!isPending && !isError && visibleTickets.length > 0 ? (
          <div className="space-y-2">
            {isFetching ? (
              <p className="text-xs text-slate-500">Refreshing ticket list…</p>
            ) : null}
            <TicketTable
              tickets={visibleTickets}
              showQuickActions
              pendingId={
                updateMutation.isPending
                  ? updateMutation.variables?.id
                  : undefined
              }
              onStatusChange={handleStatusChange}
            />
          </div>
        ) : null}
      </main>
    </div>
  );
}
