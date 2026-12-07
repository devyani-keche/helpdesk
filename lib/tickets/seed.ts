import type { Ticket } from "@/types/ticket";

export const DEMO_TICKETS: Ticket[] = [
  {
    id: "TKT-1001",
    title: "Cannot reset password on the partner portal",
    description:
      "The reset-password email arrives, but the link returns a 404. This is blocking a warehouse supervisor from logging in before the morning shift.",
    requester: "Anita Sharma",
    status: "open",
    priority: "high",
    createdAt: "2026-12-07T04:15:00.000Z",
    updatedAt: "2026-12-07T09:40:00.000Z",
  },
  {
    id: "TKT-1002",
    title: "Dashboard KPI cards show stale counts",
    description:
      "Operations managers report that open-ticket counts lag by several hours after tickets are resolved. Please confirm cache invalidation on the summary endpoint.",
    requester: "Rahul Mehta",
    status: "in-progress",
    priority: "medium",
    createdAt: "2026-12-05T11:20:00.000Z",
    updatedAt: "2026-12-07T13:05:00.000Z",
  },
  {
    id: "TKT-1003",
    title: "Request access to the staging HelpDesk environment",
    description:
      "A new intern needs read-only access to staging so they can complete onboarding exercises. Manager approval is attached in the internal notes.",
    requester: "Priya Nair",
    status: "open",
    priority: "low",
    createdAt: "2026-12-06T08:00:00.000Z",
    updatedAt: "2026-12-06T08:00:00.000Z",
  },
  {
    id: "TKT-1004",
    title: "Ticket attachments fail for files larger than 8 MB",
    description:
      "Agents cannot upload screenshots from field devices. The upload spinner hangs and no error message is shown to the user.",
    requester: "James Okonkwo",
    status: "in-progress",
    priority: "high",
    createdAt: "2026-12-04T16:45:00.000Z",
    updatedAt: "2026-12-07T10:12:00.000Z",
  },
  {
    id: "TKT-1005",
    title: "Add Hindi language option to the requester form",
    description:
      "Support volume from Hindi-speaking requesters has increased. A language toggle on the public form would reduce mis-filed tickets.",
    requester: "Neha Kapoor",
    status: "open",
    priority: "medium",
    createdAt: "2026-12-03T09:30:00.000Z",
    updatedAt: "2026-12-06T14:22:00.000Z",
  },
  {
    id: "TKT-1006",
    title: "Resolved: SSO login timeout on Safari",
    description:
      "Safari users were signed out after five minutes of idle time. Session cookie flags were updated and the issue is no longer reproducible.",
    requester: "Lucas Bennett",
    status: "resolved",
    priority: "high",
    createdAt: "2026-11-28T07:10:00.000Z",
    updatedAt: "2026-12-02T18:00:00.000Z",
  },
  {
    id: "TKT-1007",
    title: "Night-shift agents cannot hear desktop notifications",
    description:
      "Notification sounds are muted when the OS is in focus-assist mode. Agents miss new high-priority tickets unless they refresh the page.",
    requester: "Sofia Alvarez",
    status: "open",
    priority: "medium",
    createdAt: "2026-12-07T18:05:00.000Z",
    updatedAt: "2026-12-07T18:05:00.000Z",
  },
  {
    id: "TKT-1008",
    title: "Export CSV includes duplicate rows",
    description:
      "Weekly ticket exports contain duplicated IDs when a ticket is updated during the export window. Finance uses this file for SLA reporting.",
    requester: "Dev Patel",
    status: "in-progress",
    priority: "medium",
    createdAt: "2026-12-01T12:00:00.000Z",
    updatedAt: "2026-12-07T11:48:00.000Z",
  },
  {
    id: "TKT-1009",
    title: "Printer mapping missing on floor 3 workstations",
    description:
      "Three support desks on floor 3 cannot print visitor badges. The print queue is visible but jobs remain stuck in 'paused'.",
    requester: "Maya Chen",
    status: "resolved",
    priority: "low",
    createdAt: "2026-11-30T05:40:00.000Z",
    updatedAt: "2026-12-01T09:15:00.000Z",
  },
  {
    id: "TKT-1010",
    title: "Priority field defaults to low after clone",
    description:
      "When an agent clones a high-priority ticket, the new ticket is saved as low priority. This caused a missed SLA yesterday.",
    requester: "Omar Haddad",
    status: "open",
    priority: "high",
    createdAt: "2026-12-07T02:25:00.000Z",
    updatedAt: "2026-12-07T15:33:00.000Z",
  },
  {
    id: "TKT-1011",
    title: "Knowledge-base search returns unrelated articles",
    description:
      "Searching for 'invoice mismatch' returns password-reset articles. Ranking appears to ignore title matches in favour of older tags.",
    requester: "Elena Rossi",
    status: "in-progress",
    priority: "low",
    createdAt: "2026-12-02T10:18:00.000Z",
    updatedAt: "2026-12-06T17:09:00.000Z",
  },
  {
    id: "TKT-1012",
    title: "Mobile layout truncates requester names",
    description:
      "On phones narrower than 400px, requester names overflow the ticket card and hide the status badge. Please stack metadata on small screens.",
    requester: "Hannah Brooks",
    status: "resolved",
    priority: "medium",
    createdAt: "2026-11-26T19:00:00.000Z",
    updatedAt: "2026-12-04T08:27:00.000Z",
  },
];
