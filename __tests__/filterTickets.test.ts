import { countTicketsByStatus, filterTickets } from "@/lib/tickets/filter";
import type { Ticket } from "@/types/ticket";

const tickets: Ticket[] = [
  {
    id: "TKT-1",
    title: "Password reset failing",
    description: "Link is expired",
    requester: "Anita Sharma",
    status: "open",
    priority: "high",
    createdAt: "2026-12-01T00:00:00.000Z",
    updatedAt: "2026-12-01T00:00:00.000Z",
  },
  {
    id: "TKT-2",
    title: "Export CSV duplicates",
    description: "Rows repeat",
    requester: "Dev Patel",
    status: "in-progress",
    priority: "medium",
    createdAt: "2026-12-01T00:00:00.000Z",
    updatedAt: "2026-12-01T00:00:00.000Z",
  },
  {
    id: "TKT-3",
    title: "Printer mapping",
    description: "Floor 3",
    requester: "Maya Chen",
    status: "resolved",
    priority: "low",
    createdAt: "2026-12-01T00:00:00.000Z",
    updatedAt: "2026-12-01T00:00:00.000Z",
  },
];

describe("filterTickets", () => {
  it("filters by search across title and requester", () => {
    expect(
      filterTickets(tickets, {
        search: "anita",
        status: "all",
        priority: "all",
      }).map((ticket) => ticket.id),
    ).toEqual(["TKT-1"]);

    expect(
      filterTickets(tickets, {
        search: "csv",
        status: "all",
        priority: "all",
      }).map((ticket) => ticket.id),
    ).toEqual(["TKT-2"]);
  });

  it("filters by status and priority together", () => {
    expect(
      filterTickets(tickets, {
        search: "",
        status: "open",
        priority: "high",
      }).map((ticket) => ticket.id),
    ).toEqual(["TKT-1"]);

    expect(
      filterTickets(tickets, {
        search: "",
        status: "open",
        priority: "low",
      }),
    ).toHaveLength(0);
  });
});

describe("countTicketsByStatus", () => {
  it("returns total and per-status counts", () => {
    expect(countTicketsByStatus(tickets)).toEqual({
      total: 3,
      open: 1,
      inProgress: 1,
      resolved: 1,
    });
  });
});
