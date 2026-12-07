import type { Ticket, TicketNote } from "@/types/ticket";

export const DEMO_COOKIE = "helpdesk-demo";

export interface DemoSnapshot {
  tickets: Ticket[];
  notes: Record<string, TicketNote[]>;
}

const emptySnapshot = (): DemoSnapshot => ({ tickets: [], notes: {} });

export function parseSnapshot(raw: string | undefined): DemoSnapshot {
  if (!raw) return emptySnapshot();
  try {
    const parsed = JSON.parse(raw) as Partial<DemoSnapshot>;
    const tickets = Array.isArray(parsed.tickets) ? parsed.tickets : [];
    const notes =
      parsed.notes && typeof parsed.notes === "object" ? parsed.notes : {};
    return { tickets, notes };
  } catch {
    return emptySnapshot();
  }
}

export function readSnapshotFromHeader(
  cookieHeader: string | null,
): DemoSnapshot {
  if (!cookieHeader) return emptySnapshot();
  const parts = cookieHeader.split(";").map((part) => part.trim());
  const match = parts.find((part) => part.startsWith(`${DEMO_COOKIE}=`));
  if (!match) return emptySnapshot();
  const raw = decodeURIComponent(match.slice(DEMO_COOKIE.length + 1));
  return parseSnapshot(raw);
}

function fitSnapshot(snapshot: DemoSnapshot): DemoSnapshot {
  const tickets = [...snapshot.tickets].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt),
  );
  const notes = { ...snapshot.notes };
  let next: DemoSnapshot = { tickets, notes };

  while (JSON.stringify(next).length > 3500 && next.tickets.length > 1) {
    const removed = next.tickets[next.tickets.length - 1];
    const remaining = next.tickets.slice(0, -1);
    const remainingNotes = { ...next.notes };
    delete remainingNotes[removed.id];
    next = { tickets: remaining, notes: remainingNotes };
  }

  return next;
}

export function snapshotValue(snapshot: DemoSnapshot): string {
  return JSON.stringify(fitSnapshot(snapshot));
}

export function upsertTicket(
  snapshot: DemoSnapshot,
  ticket: Ticket,
  notes?: TicketNote[],
): DemoSnapshot {
  return fitSnapshot({
    tickets: [
      ticket,
      ...snapshot.tickets.filter((item) => item.id !== ticket.id),
    ],
    notes: notes
      ? { ...snapshot.notes, [ticket.id]: notes }
      : snapshot.notes,
  });
}

export function pickTicket(
  memory: Ticket | undefined,
  fromCookie: Ticket | undefined,
): Ticket | undefined {
  if (!memory) return fromCookie;
  if (!fromCookie) return memory;
  return fromCookie.updatedAt >= memory.updatedAt ? fromCookie : memory;
}

export function mergeTickets(memory: Ticket[], snapshot: DemoSnapshot): Ticket[] {
  const byId = new Map(memory.map((ticket) => [ticket.id, ticket]));
  for (const ticket of snapshot.tickets) {
    const current = byId.get(ticket.id);
    if (!current || ticket.updatedAt >= current.updatedAt) {
      byId.set(ticket.id, ticket);
    }
  }
  return [...byId.values()].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt),
  );
}

export function mergeNotes(
  memoryNotes: TicketNote[],
  cookieNotes: TicketNote[],
): TicketNote[] {
  const byId = new Map<string, TicketNote>();
  for (const note of memoryNotes) byId.set(note.id, note);
  for (const note of cookieNotes) byId.set(note.id, note);
  return [...byId.values()].sort((a, b) =>
    a.createdAt.localeCompare(b.createdAt),
  );
}

export function findSnapshotTicket(
  snapshot: DemoSnapshot,
  id: string,
): Ticket | undefined {
  return snapshot.tickets.find((ticket) => ticket.id === id);
}
