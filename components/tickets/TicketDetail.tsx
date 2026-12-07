"use client";

import { TicketNotes } from "@/components/tickets/TicketNotes";
import { PriorityBadge, StatusBadge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { showToast } from "@/features/session/sessionSlice";
import { useTicketQuery, useUpdateTicketMutation } from "@/lib/query/hooks";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { formatDate } from "@/lib/tickets/format";
import type {
  Ticket,
  TicketNote,
  TicketPriority,
  TicketStatus,
} from "@/types/ticket";
import { useEffect, useState } from "react";

export function TicketDetail({
  ticketId,
  initialTicket,
  initialNotes,
}: {
  ticketId: string;
  initialTicket: Ticket;
  initialNotes: TicketNote[];
}) {
  const session = useAppSelector((state) => state.session);
  const dispatch = useAppDispatch();
  const { data, isError, refetch } = useTicketQuery(ticketId);
  const ticket = data?.ticket ?? initialTicket;
  const notes = data?.notes ?? initialNotes;
  const isAgent = session.role === "agent";
  const homeHref = isAgent ? "/admin" : session.role === "requester" ? "/portal" : "/";
  const updateMutation = useUpdateTicketMutation(ticketId);
  const [status, setStatus] = useState<TicketStatus>(ticket.status);
  const [priority, setPriority] = useState<TicketPriority>(ticket.priority);

  useEffect(() => {
    setStatus(ticket.status);
    setPriority(ticket.priority);
  }, [ticket.status, ticket.priority]);

  const hasChanges =
    status !== ticket.status || priority !== ticket.priority;

  function handleSave() {
    updateMutation.mutate(
      { status, priority },
      {
        onSuccess: () => dispatch(showToast("Ticket updated")),
      },
    );
  }

  if (isError) {
    return (
      <Card>
        <p className="text-sm text-rose-800">
          This ticket could not be refreshed. You can retry or go back.
        </p>
        <div className="mt-4 flex gap-3">
          <Button variant="secondary" onClick={() => void refetch()}>
            Retry
          </Button>
          <ButtonLink href={homeHref} variant="ghost">
            Back
          </ButtonLink>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-mono text-sm text-slate-500">{ticket.id}</p>
          <h1 className="mt-1 text-2xl font-semibold text-slate-900">
            {ticket.title}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Requested by {ticket.requester}
          </p>
        </div>
        <div className="flex gap-2">
          <PriorityBadge priority={ticket.priority} />
          <StatusBadge status={ticket.status} />
        </div>
      </div>

      <Card>
        <h2 className="text-sm font-semibold text-slate-900">Description</h2>
        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
          {ticket.description}
        </p>
        <dl className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
          <div>
            <dt className="font-medium text-slate-800">Created</dt>
            <dd>{formatDate(ticket.createdAt)}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-800">Last updated</dt>
            <dd>{formatDate(ticket.updatedAt)}</dd>
          </div>
        </dl>
      </Card>

      {isAgent ? (
        <Card>
          <h2 className="text-sm font-semibold text-slate-900">
            Agent controls
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Select
              id="ticket-status"
              name="status"
              label="Status"
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as TicketStatus)
              }
            >
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </Select>
            <Select
              id="ticket-priority"
              name="priority"
              label="Priority"
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value as TicketPriority)
              }
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </Select>
          </div>
          {updateMutation.isError ? (
            <p className="mt-3 text-sm text-rose-700">
              The ticket could not be updated. Try again.
            </p>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-3">
            <Button
              onClick={handleSave}
              disabled={!hasChanges || updateMutation.isPending}
            >
              {updateMutation.isPending ? "Saving…" : "Save changes"}
            </Button>
            <ButtonLink href={homeHref} variant="secondary">
              Back to queue
            </ButtonLink>
          </div>
        </Card>
      ) : (
        <Card>
          <h2 className="text-sm font-semibold text-slate-900">Status</h2>
          <p className="mt-2 text-sm text-slate-600">
            Agents update status from the operations console. You can add a
            follow-up note below.
          </p>
          <div className="mt-4">
            <ButtonLink href={homeHref} variant="secondary">
              Back to my requests
            </ButtonLink>
          </div>
        </Card>
      )}

      <TicketNotes ticketId={ticketId} notes={notes} />
    </div>
  );
}
