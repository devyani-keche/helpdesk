import type {
  Ticket,
  TicketCounts,
  TicketFilters,
} from "@/types/ticket";

export function filterTickets(
  tickets: Ticket[],
  filters: TicketFilters,
): Ticket[] {
  const query = filters.search.trim().toLowerCase();

  return tickets.filter((ticket) => {
    const matchesSearch =
      query.length === 0 ||
      ticket.title.toLowerCase().includes(query) ||
      ticket.requester.toLowerCase().includes(query);
    const matchesStatus =
      filters.status === "all" || ticket.status === filters.status;
    const matchesPriority =
      filters.priority === "all" || ticket.priority === filters.priority;

    return matchesSearch && matchesStatus && matchesPriority;
  });
}

export function countTicketsByStatus(tickets: Ticket[]): TicketCounts {
  return tickets.reduce<TicketCounts>(
    (counts, ticket) => {
      counts.total += 1;
      if (ticket.status === "open") counts.open += 1;
      if (ticket.status === "in-progress") counts.inProgress += 1;
      if (ticket.status === "resolved") counts.resolved += 1;
      return counts;
    },
    { total: 0, open: 0, inProgress: 0, resolved: 0 },
  );
}
