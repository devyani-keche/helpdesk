export type TicketStatus = "open" | "in-progress" | "resolved";
export type TicketPriority = "low" | "medium" | "high";

export interface Ticket {
  id: string;
  title: string;
  description: string;
  requester: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
  updatedAt: string;
}

export type StatusFilter = TicketStatus | "all";
export type PriorityFilter = TicketPriority | "all";

export interface TicketFilters {
  search: string;
  status: StatusFilter;
  priority: PriorityFilter;
}

export interface TicketCounts {
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
}

export interface CreateTicketInput {
  title: string;
  requester: string;
  description: string;
  priority: TicketPriority;
}

export interface UpdateTicketInput {
  status?: TicketStatus;
  priority?: TicketPriority;
}

export type DemoRole = "requester" | "agent";

export interface TicketNote {
  id: string;
  ticketId: string;
  author: string;
  role: DemoRole;
  message: string;
  createdAt: string;
}

export interface CreateNoteInput {
  author: string;
  role: DemoRole;
  message: string;
}
