"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { showToast } from "@/features/session/sessionSlice";
import { useCreateNoteMutation } from "@/lib/query/hooks";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { formatDate } from "@/lib/tickets/format";
import type { TicketNote } from "@/types/ticket";

export function TicketNotes({
  ticketId,
  notes,
}: {
  ticketId: string;
  notes: TicketNote[];
}) {
  const session = useAppSelector((state) => state.session);
  const dispatch = useAppDispatch();
  const mutation = useCreateNoteMutation(ticketId);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim()) {
      setError("Message is required");
      return;
    }
    if (!session.displayName || !session.role) {
      setError("Choose a role on the home page before commenting.");
      return;
    }
    setError("");
    mutation.mutate(
      {
        author: session.displayName,
        role: session.role,
        message: message.trim(),
      },
      {
        onSuccess: () => {
          setMessage("");
          dispatch(showToast("Note added"));
        },
      },
    );
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-900">Conversation</h2>
      {notes.length === 0 ? (
        <p className="mt-2 text-sm text-slate-600">
          No notes yet. Add a follow-up for the other side to see.
        </p>
      ) : (
        <ol className="mt-4 space-y-3">
          {notes.map((note) => (
            <li key={note.id} className="rounded-md bg-slate-50 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {note.author} · {note.role}
              </p>
              <p className="mt-1 text-sm text-slate-800">{note.message}</p>
              <p className="mt-1 text-xs text-slate-500">
                {formatDate(note.createdAt)}
              </p>
            </li>
          ))}
        </ol>
      )}
      <form onSubmit={handleSubmit} className="mt-4 space-y-2">
        <label htmlFor="note" className="text-sm font-medium text-slate-800">
          Add a note
        </label>
        <textarea
          id="note"
          rows={3}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-700"
        />
        {error ? <p className="text-sm text-rose-700">{error}</p> : null}
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Sending…" : "Post note"}
        </Button>
      </form>
    </section>
  );
}
