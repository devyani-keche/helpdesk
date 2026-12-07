import { NextResponse } from "next/server";
import { getTicketById, listNotes, updateTicket } from "@/lib/tickets/store";
import { validateUpdateTicket } from "@/lib/tickets/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const ticket = getTicketById(id);

  if (!ticket) {
    return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }

  return NextResponse.json({ ticket, notes: listNotes(id) });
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

  const ticket = updateTicket(id, result.data);
  if (!ticket) {
    return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }

  return NextResponse.json({ ticket });
}
