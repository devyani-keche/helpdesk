import type {
  CreateNoteInput,
  CreateTicketInput,
  Ticket,
  TicketNote,
  UpdateTicketInput,
} from "@/types/ticket";
import { DEMO_TICKETS } from "@/lib/tickets/seed";

interface TicketStore {
  tickets: Ticket[];
  notes: Record<string, TicketNote[]>;
  nextNumber: number;
  nextNoteNumber: number;
}

const globalStore = globalThis as typeof globalThis & {
  helpdeskStore?: TicketStore;
};

function createStore(): TicketStore {
  return {
    tickets: DEMO_TICKETS.map((ticket) => ({ ...ticket })),
    notes: {},
    nextNumber: 1013,
    nextNoteNumber: 1,
  };
}

function getStore(): TicketStore {
  if (!globalStore.helpdeskStore) {
    globalStore.helpdeskStore = createStore();
  }
  return globalStore.helpdeskStore;
}

function clone(ticket: Ticket): Ticket {
  return { ...ticket };
}

function cloneNotes(notes: TicketNote[]): TicketNote[] {
  return notes.map((note) => ({ ...note }));
}

export function listTickets(): Ticket[] {
  return getStore().tickets.map(clone);
}

export function getTicketById(id: string): Ticket | undefined {
  const ticket = getStore().tickets.find((item) => item.id === id);
  return ticket ? clone(ticket) : undefined;
}

export function listNotes(ticketId: string): TicketNote[] {
  return cloneNotes(getStore().notes[ticketId] ?? []);
}

export function createTicket(input: CreateTicketInput): Ticket {
  const store = getStore();
  const now = new Date().toISOString();
  const ticket: Ticket = {
    id: `TKT-${store.nextNumber}`,
    title: input.title,
    description: input.description,
    requester: input.requester,
    status: "open",
    priority: input.priority,
    createdAt: now,
    updatedAt: now,
  };
  store.nextNumber += 1;
  store.tickets = [ticket, ...store.tickets];
  store.notes[ticket.id] = [];
  return clone(ticket);
}

export function updateTicket(
  id: string,
  input: UpdateTicketInput,
): Ticket | undefined {
  const store = getStore();
  const index = store.tickets.findIndex((item) => item.id === id);
  if (index === -1) {
    return undefined;
  }

  const current = store.tickets[index];
  const updated: Ticket = {
    ...current,
    status: input.status ?? current.status,
    priority: input.priority ?? current.priority,
    updatedAt: new Date().toISOString(),
  };
  store.tickets[index] = updated;
  return clone(updated);
}

export function addNote(
  ticketId: string,
  input: CreateNoteInput,
): TicketNote | undefined {
  const store = getStore();
  const ticket = store.tickets.find((item) => item.id === ticketId);
  if (!ticket) {
    return undefined;
  }

  const note: TicketNote = {
    id: `NOTE-${store.nextNoteNumber}`,
    ticketId,
    author: input.author,
    role: input.role,
    message: input.message,
    createdAt: new Date().toISOString(),
  };
  store.nextNoteNumber += 1;
  store.notes[ticketId] = [...(store.notes[ticketId] ?? []), note];
  ticket.updatedAt = note.createdAt;
  return { ...note };
}
