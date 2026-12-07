import type {
  CreateNoteInput,
  CreateTicketInput,
  DemoRole,
  TicketPriority,
  TicketStatus,
  UpdateTicketInput,
} from "@/types/ticket";

const STATUSES: TicketStatus[] = ["open", "in-progress", "resolved"];
const PRIORITIES: TicketPriority[] = ["low", "medium", "high"];

export interface FieldErrors {
  title?: string;
  requester?: string;
  description?: string;
  priority?: string;
  status?: string;
  message?: string;
  author?: string;
}

export function isTicketStatus(value: unknown): value is TicketStatus {
  return typeof value === "string" && STATUSES.includes(value as TicketStatus);
}

export function isTicketPriority(value: unknown): value is TicketPriority {
  return (
    typeof value === "string" && PRIORITIES.includes(value as TicketPriority)
  );
}

function requiredText(value: unknown, field: string): string | undefined {
  if (typeof value !== "string" || value.trim().length === 0) {
    return `${field} is required`;
  }
  return undefined;
}

export function validateCreateTicket(body: unknown): {
  data?: CreateTicketInput;
  errors?: FieldErrors;
} {
  if (body === null || typeof body !== "object") {
    return {
      errors: { title: "Request body must be a JSON object" },
    };
  }

  const input = body as Record<string, unknown>;
  const errors: FieldErrors = {};

  const titleError = requiredText(input.title, "Title");
  const requesterError = requiredText(input.requester, "Requester");
  const descriptionError = requiredText(input.description, "Description");

  if (titleError) errors.title = titleError;
  if (requesterError) errors.requester = requesterError;
  if (descriptionError) errors.description = descriptionError;

  if (!isTicketPriority(input.priority)) {
    errors.priority = "Priority must be low, medium, or high";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return {
    data: {
      title: String(input.title).trim(),
      requester: String(input.requester).trim(),
      description: String(input.description).trim(),
      priority: input.priority as TicketPriority,
    },
  };
}

export function validateUpdateTicket(body: unknown): {
  data?: UpdateTicketInput;
  errors?: FieldErrors;
} {
  if (body === null || typeof body !== "object") {
    return {
      errors: { status: "Request body must be a JSON object" },
    };
  }

  const input = body as Record<string, unknown>;
  const errors: FieldErrors = {};
  const data: UpdateTicketInput = {};

  if (input.status !== undefined) {
    if (!isTicketStatus(input.status)) {
      errors.status = "Status must be open, in-progress, or resolved";
    } else {
      data.status = input.status;
    }
  }

  if (input.priority !== undefined) {
    if (!isTicketPriority(input.priority)) {
      errors.priority = "Priority must be low, medium, or high";
    } else {
      data.priority = input.priority;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  if (data.status === undefined && data.priority === undefined) {
    return {
      errors: { status: "Provide a status and/or priority to update" },
    };
  }

  return { data };
}

export function validateCreateNote(body: unknown): {
  data?: CreateNoteInput;
  errors?: FieldErrors;
} {
  if (body === null || typeof body !== "object") {
    return { errors: { message: "Request body must be a JSON object" } };
  }

  const input = body as Record<string, unknown>;
  const errors: FieldErrors = {};
  const authorError = requiredText(input.author, "Author");
  const messageError = requiredText(input.message, "Message");

  if (authorError) errors.author = authorError;
  if (messageError) errors.message = messageError;
  if (input.role !== "requester" && input.role !== "agent") {
    errors.author = "Role must be requester or agent";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return {
    data: {
      author: String(input.author).trim(),
      role: input.role as DemoRole,
      message: String(input.message).trim(),
    },
  };
}
