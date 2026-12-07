import { render, screen } from "@testing-library/react";
import { TicketTable } from "@/components/dashboard/TicketTable";
import type { Ticket } from "@/types/ticket";

const tickets: Ticket[] = [
  {
    id: "TKT-1001",
    title: "Cannot reset password on the partner portal",
    description: "Reset link returns 404",
    requester: "Anita Sharma",
    status: "open",
    priority: "high",
    createdAt: "2026-12-07T04:15:00.000Z",
    updatedAt: "2026-12-07T09:40:00.000Z",
  },
  {
    id: "TKT-1002",
    title: "Dashboard KPI cards show stale counts",
    description: "Counts lag after resolve",
    requester: "Rahul Mehta",
    status: "in-progress",
    priority: "medium",
    createdAt: "2026-12-05T11:20:00.000Z",
    updatedAt: "2026-12-07T13:05:00.000Z",
  },
];

describe("TicketTable", () => {
  it("renders ticket titles", () => {
    render(<TicketTable tickets={tickets} />);

    expect(
      screen.getAllByText("Cannot reset password on the partner portal").length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText("Dashboard KPI cards show stale counts").length,
    ).toBeGreaterThan(0);
  });
});
