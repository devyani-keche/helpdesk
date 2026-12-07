"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { PriorityBadge, StatusBadge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { countTicketsByStatus } from "@/lib/tickets/filter";
import { formatDate } from "@/lib/tickets/format";
import { useTicketsQuery } from "@/lib/query/hooks";
import { useAppSelector } from "@/lib/store/hooks";

const steps = ["open", "in-progress", "resolved"] as const;

export function PortalClient() {
  const router = useRouter();
  const session = useAppSelector((state) => state.session);
  const { data, isPending, isError, refetch } = useTicketsQuery();

  useEffect(() => {
    if (session.role === "agent") {
      router.replace("/admin");
    }
  }, [session.role, router]);

  const mine = (data ?? []).filter(
    (ticket) =>
      ticket.requester.toLowerCase() === session.displayName.toLowerCase(),
  );
  const counts = countTicketsByStatus(mine);

  return (
    <div className="min-h-screen bg-sky-50">
      <header className="border-b border-sky-100 bg-white">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
              Requester portal · demo
            </p>
            <h1 className="text-xl font-semibold text-slate-900">
              Hi, {session.displayName || "there"}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Track only your requests. Switch role anytime from the home page.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href="/tickets/new">New request</ButtonLink>
            <ButtonLink href="/" variant="secondary">
              Switch role
            </ButtonLink>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-6">
        <section className="grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Open</p>
            <p className="text-2xl font-semibold">{counts.open}</p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">In progress</p>
            <p className="text-2xl font-semibold">{counts.inProgress}</p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">Resolved</p>
            <p className="text-2xl font-semibold">{counts.resolved}</p>
          </div>
        </section>

        {isPending ? (
          <p className="text-sm text-slate-600">Loading your tickets…</p>
        ) : null}
        {isError ? (
          <button type="button" onClick={() => void refetch()} className="text-sm underline">
            Could not load tickets. Retry
          </button>
        ) : null}

        {!isPending && !isError && mine.length === 0 ? (
          <EmptyState
            title="You have no tickets yet"
            description="Create a request and it will appear here under your name."
          />
        ) : null}

        <ul className="space-y-4">
          {mine.map((ticket) => (
            <li
              key={ticket.id}
              className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-slate-500">{ticket.id}</p>
                  <h2 className="mt-1 text-lg font-semibold text-slate-900">
                    {ticket.title}
                  </h2>
                </div>
                <div className="flex gap-2">
                  <PriorityBadge priority={ticket.priority} />
                  <StatusBadge status={ticket.status} />
                </div>
              </div>
              <ol className="mt-4 flex gap-2">
                {steps.map((step, index) => {
                  const currentIndex = steps.indexOf(ticket.status);
                  const done = index <= currentIndex;
                  return (
                    <li
                      key={step}
                      className={`h-2 flex-1 rounded-full ${
                        done ? "bg-sky-600" : "bg-slate-200"
                      }`}
                      aria-label={step}
                    />
                  );
                })}
              </ol>
              <p className="mt-3 text-sm text-slate-600">
                Updated {formatDate(ticket.updatedAt)}
              </p>
              <Link
                href={`/tickets/${ticket.id}`}
                className="mt-3 inline-block text-sm font-semibold text-sky-800 underline-offset-2 hover:underline"
              >
                Open request
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
