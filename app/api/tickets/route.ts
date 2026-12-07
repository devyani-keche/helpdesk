import { NextResponse } from "next/server";
import { filterTickets } from "@/lib/tickets/filter";
import {
  mergeTickets,
  readSnapshotFromHeader,
  snapshotValue,
  upsertTicket,
  DEMO_COOKIE,
} from "@/lib/tickets/demoCookie";
import { createTicket, listTickets } from "@/lib/tickets/store";
import {
  isTicketPriority,
  isTicketStatus,
  validateCreateTicket,
} from "@/lib/tickets/validation";
import type { PriorityFilter, StatusFilter } from "@/types/ticket";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") ?? "";
  const statusParam = searchParams.get("status");
  const priorityParam = searchParams.get("priority");

  const status: StatusFilter =
    statusParam && statusParam !== "all" && isTicketStatus(statusParam)
      ? statusParam
      : "all";
  const priority: PriorityFilter =
    priorityParam && priorityParam !== "all" && isTicketPriority(priorityParam)
      ? priorityParam
      : "all";

  const snapshot = readSnapshotFromHeader(request.headers.get("cookie"));
  const tickets = filterTickets(mergeTickets(listTickets(), snapshot), {
    search,
    status,
    priority,
  });
  return NextResponse.json({ tickets });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  const result = validateCreateTicket(body);
  if (result.errors || !result.data) {
    return NextResponse.json(
      { error: "Validation failed", fields: result.errors },
      { status: 400 },
    );
  }

  const ticket = createTicket(result.data);
  const snapshot = upsertTicket(
    readSnapshotFromHeader(request.headers.get("cookie")),
    ticket,
    [],
  );
  const response = NextResponse.json({ ticket }, { status: 201 });
  response.cookies.set(DEMO_COOKIE, snapshotValue(snapshot), {
    path: "/",
    maxAge: 60 * 60 * 24,
    sameSite: "lax",
  });
  return response;
}
