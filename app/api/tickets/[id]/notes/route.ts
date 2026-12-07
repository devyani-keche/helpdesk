import { NextResponse } from "next/server";
import {
  DEMO_COOKIE,
  findSnapshotTicket,
  mergeNotes,
  readSnapshotFromHeader,
  snapshotValue,
  upsertTicket,
} from "@/lib/tickets/demoCookie";
import { addNote, getTicketById, listNotes } from "@/lib/tickets/store";
import { validateCreateNote } from "@/lib/tickets/validation";
import type { TicketNote } from "@/types/ticket";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const snapshot = readSnapshotFromHeader(request.headers.get("cookie"));
  if (!getTicketById(id) && !findSnapshotTicket(snapshot, id)) {
    return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }
  return NextResponse.json({
    notes: mergeNotes(listNotes(id), snapshot.notes[id] ?? []),
  });
}

export async function POST(request: Request, context: RouteContext) {
  const { id } = await context.params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const result = validateCreateNote(body);
  if (result.errors || !result.data) {
    return NextResponse.json(
      { error: "Validation failed", fields: result.errors },
      { status: 400 },
    );
  }

  const snapshot = readSnapshotFromHeader(request.headers.get("cookie"));
  const existing = getTicketById(id) ?? findSnapshotTicket(snapshot, id);
  if (!existing) {
    return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }

  const storedNote = addNote(id, result.data);
  const note: TicketNote = storedNote ?? {
    id: `NOTE-${Date.now()}`,
    ticketId: id,
    author: result.data.author,
    role: result.data.role,
    message: result.data.message,
    createdAt: new Date().toISOString(),
  };
  const notes = mergeNotes(listNotes(id), [
    ...(snapshot.notes[id] ?? []),
    note,
  ]);
  const response = NextResponse.json({ note, notes }, { status: 201 });
  response.cookies.set(
    DEMO_COOKIE,
    snapshotValue(
      upsertTicket(
        snapshot,
        { ...existing, updatedAt: note.createdAt },
        notes,
      ),
    ),
    { path: "/", maxAge: 60 * 60 * 24, sameSite: "lax" },
  );
  return response;
}
