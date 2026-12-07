import { NextResponse } from "next/server";
import {
  DEMO_COOKIE,
  findSnapshotTicket,
  mergeNotes,
  pickTicket,
  readSnapshotFromHeader,
  snapshotValue,
  upsertTicket,
} from "@/lib/tickets/demoCookie";
import { getTicketById, listNotes, updateTicket } from "@/lib/tickets/store";
import { validateUpdateTicket } from "@/lib/tickets/validation";
import type { Ticket } from "@/types/ticket";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const snapshot = readSnapshotFromHeader(request.headers.get("cookie"));
  const ticket = pickTicket(getTicketById(id), findSnapshotTicket(snapshot, id));

  if (!ticket) {
    return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }

  return NextResponse.json({
    ticket,
    notes: mergeNotes(listNotes(id), snapshot.notes[id] ?? []),
  });
}

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  const result = validateUpdateTicket(body);
  if (result.errors || !result.data) {
    return NextResponse.json(
      { error: "Validation failed", fields: result.errors },
      { status: 400 },
    );
  }

  const snapshot = readSnapshotFromHeader(request.headers.get("cookie"));
  const stored = updateTicket(id, result.data);
  const previous = stored ?? findSnapshotTicket(snapshot, id);
  if (!previous) {
    return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }

  const ticket: Ticket = stored ?? {
    ...previous,
    status: result.data.status ?? previous.status,
    priority: result.data.priority ?? previous.priority,
    updatedAt: new Date().toISOString(),
  };
  const response = NextResponse.json({ ticket });
  response.cookies.set(
    DEMO_COOKIE,
    snapshotValue(upsertTicket(snapshot, ticket)),
    { path: "/", maxAge: 60 * 60 * 24, sameSite: "lax" },
  );
  return response;
}
