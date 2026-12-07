import { NextResponse } from "next/server";
import { addNote, getTicketById, listNotes } from "@/lib/tickets/store";
import { validateCreateNote } from "@/lib/tickets/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  if (!getTicketById(id)) {
    return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }
  return NextResponse.json({ notes: listNotes(id) });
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

  const note = addNote(id, result.data);
  if (!note) {
    return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }

  return NextResponse.json({ note, notes: listNotes(id) }, { status: 201 });
}
