import type { TicketPriority, TicketStatus } from "@/types/ticket";

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

export function statusLabel(status: TicketStatus): string {
  if (status === "in-progress") return "In Progress";
  if (status === "open") return "Open";
  return "Resolved";
}

export function priorityLabel(priority: TicketPriority): string {
  if (priority === "low") return "Low";
  if (priority === "medium") return "Medium";
  return "High";
}
