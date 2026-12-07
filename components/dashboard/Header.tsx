"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { clearSession } from "@/features/session/sessionSlice";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";

export function Header() {
  const session = useAppSelector((state) => state.session);
  const dispatch = useAppDispatch();

  return (
    <header className="border-b border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-300">
            Agent console · demo
          </p>
          <h1 className="text-xl font-semibold">HelpDesk operations</h1>
          <p className="mt-1 text-sm text-slate-300">
            {session.displayName || "Support agent"} · in-memory queue, resets
            on restart
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href="/tickets/new">Create Ticket</ButtonLink>
          <Link
            href="/"
            onClick={() => dispatch(clearSession())}
            className="inline-flex items-center rounded-md px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            Switch role
          </Link>
        </div>
      </div>
    </header>
  );
}
