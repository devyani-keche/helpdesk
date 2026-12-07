import type {
  CreateNoteInput,
  CreateTicketInput,
  Ticket,
  TicketFilters,
  TicketNote,
  UpdateTicketInput,
} from "@/types/ticket";

export class ApiError extends Error {
  status: number;
  fields?: Record<string, string>;

  constructor(
    message: string,
    status: number,
    fields?: Record<string, string>,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fields = fields;
  }
}

async function parseJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

async function request<T>(
  input: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(input, {
    ...init,
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  const payload = (await parseJson(response)) as {
    error?: string;
    fields?: Record<string, string>;
  } & T;

  if (!response.ok) {
    throw new ApiError(
      payload?.error ?? "Request failed",
      response.status,
      payload?.fields,
    );
  }

  return payload;
}

export async function fetchTickets(
  filters?: Partial<TicketFilters>,
): Promise<Ticket[]> {
  const params = new URLSearchParams();
  if (filters?.search) params.set("search", filters.search);
  if (filters?.status && filters.status !== "all") {
    params.set("status", filters.status);
  }
  if (filters?.priority && filters.priority !== "all") {
    params.set("priority", filters.priority);
  }

  const query = params.toString();
  const path = query ? `/api/tickets?${query}` : "/api/tickets";
  const data = await request<{ tickets: Ticket[] }>(path);
  return data.tickets;
}

export async function fetchTicket(
  id: string,
): Promise<{ ticket: Ticket; notes: TicketNote[] }> {
  return request<{ ticket: Ticket; notes: TicketNote[] }>(
    `/api/tickets/${id}`,
  );
}

export async function createTicketRequest(
  input: CreateTicketInput,
): Promise<Ticket> {
  const data = await request<{ ticket: Ticket }>("/api/tickets", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return data.ticket;
}

export async function updateTicketRequest(
  id: string,
  input: UpdateTicketInput,
): Promise<Ticket> {
  const data = await request<{ ticket: Ticket }>(`/api/tickets/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
  return data.ticket;
}

export async function createNoteRequest(
  id: string,
  input: CreateNoteInput,
): Promise<TicketNote[]> {
  const data = await request<{ notes: TicketNote[] }>(
    `/api/tickets/${id}/notes`,
    {
      method: "POST",
      body: JSON.stringify(input),
    },
  );
  return data.notes;
}
