"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { enterAsAgent, enterAsRequester } from "@/features/session/sessionSlice";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { DEMO_AGENT_NAME, DEMO_REQUESTERS } from "@/lib/tickets/demoUsers";

export function RolePicker() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const session = useAppSelector((state) => state.session);
  const [requesterName, setRequesterName] = useState<string>(DEMO_REQUESTERS[0]);
  const [customName, setCustomName] = useState("");

  function startRequester() {
    const name = customName.trim() || requesterName;
    dispatch(enterAsRequester(name));
    router.push("/portal");
  }

  function startAgent() {
    dispatch(enterAsAgent(DEMO_AGENT_NAME));
    router.push("/admin");
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-16">
        <header className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
            HelpDesk demo
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            Two workspaces, one ticket queue
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-300">
            Employees file and track their own requests. Agents triage the full
            queue, update status, and reply in-thread. This is an in-memory
            demo — no real login, data resets when the server restarts.
          </p>
        </header>

        {session.role ? (
          <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 text-slate-100">
            <p className="text-sm text-slate-300">Continue where you left off</p>
            <p className="mt-1 text-lg font-medium">
              {session.displayName} · {session.role}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                onClick={() =>
                  router.push(session.role === "agent" ? "/admin" : "/portal")
                }
              >
                Open workspace
              </Button>
              <Button variant="secondary" onClick={startAgent}>
                Switch to agent
              </Button>
            </div>
          </div>
        ) : null}

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-0.5 hover:border-sky-400">
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-300">
              User side
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              I need help
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              File a request, watch progress, and add follow-up notes. You only
              see tickets under your name.
            </p>
            <div className="mt-5 space-y-3">
              <p className="text-sm font-medium text-slate-200">
                Choose a demo employee
              </p>
              <div className="flex flex-wrap gap-2">
                {DEMO_REQUESTERS.map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      setRequesterName(name);
                      setCustomName("");
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                      requesterName === name && !customName
                        ? "bg-sky-400 text-slate-950"
                        : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-medium text-slate-200">
                  Or type another name
                </span>
                <input
                  id="custom-requester"
                  value={customName}
                  onChange={(event) => setCustomName(event.target.value)}
                  className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
              </label>
            </div>
            <Button className="mt-5 w-full" onClick={startRequester}>
              Enter requester portal
            </Button>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-0.5 hover:border-amber-400">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-300">
              Admin side
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              I support people
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Search the queue, click summary cards to filter, change status
              inline, and reply as {DEMO_AGENT_NAME}.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-slate-300">
              <li>Live counts for open / in progress / resolved</li>
              <li>Quick status actions in the table</li>
              <li>Priority and thread updates</li>
            </ul>
            <Button className="mt-8 w-full bg-amber-500 hover:bg-amber-400" onClick={startAgent}>
              Enter agent console
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
