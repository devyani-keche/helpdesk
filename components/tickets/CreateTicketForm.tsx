"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { showToast } from "@/features/session/sessionSlice";
import { useCreateTicketMutation } from "@/lib/query/hooks";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import type { FieldErrors } from "@/lib/tickets/validation";
import type { TicketPriority } from "@/types/ticket";

interface FormState {
  title: string;
  requester: string;
  description: string;
  priority: TicketPriority | "";
}

const emptyForm: FormState = {
  title: "",
  requester: "",
  description: "",
  priority: "",
};

function validateForm(form: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.title.trim()) errors.title = "Title is required";
  if (!form.requester.trim()) errors.requester = "Requester is required";
  if (!form.description.trim()) errors.description = "Description is required";
  if (!form.priority) errors.priority = "Priority is required";
  return errors;
}

export function CreateTicketForm() {
  const router = useRouter();
  const session = useAppSelector((state) => state.session);
  const dispatch = useAppDispatch();
  const mutation = useCreateTicketMutation();
  const lockRequester = session.role === "requester" && Boolean(session.displayName);
  const cancelHref =
    session.role === "agent"
      ? "/admin"
      : session.role === "requester"
        ? "/portal"
        : "/";
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    if (lockRequester) {
      setForm((current) => ({ ...current, requester: session.displayName }));
    }
  }, [lockRequester, session.displayName]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !form.priority) {
      return;
    }

    mutation.mutate(
      {
        title: form.title.trim(),
        requester: form.requester.trim(),
        description: form.description.trim(),
        priority: form.priority,
      },
      {
        onSuccess: (ticket) => {
          dispatch(showToast(`Created ${ticket.id}`));
          router.push(`/tickets/${ticket.id}`);
        },
      },
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4"
      aria-describedby={mutation.isError ? "create-ticket-error" : undefined}
    >
      <Input
        id="title"
        name="title"
        label="Title"
        value={form.title}
        onChange={(event) =>
          setForm((current) => ({ ...current, title: event.target.value }))
        }
        error={errors.title}
      />
      {lockRequester ? (
        <p className="text-sm text-slate-600">
          Filing as <span className="font-medium">{session.displayName}</span>
        </p>
      ) : (
        <Input
          id="requester"
          name="requester"
          label="Requester"
          value={form.requester}
          onChange={(event) =>
            setForm((current) => ({
              ...current,
              requester: event.target.value,
            }))
          }
          error={errors.requester}
        />
      )}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="description" className="text-sm font-medium text-slate-800">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={6}
          value={form.description}
          onChange={(event) =>
            setForm((current) => ({
              ...current,
              description: event.target.value,
            }))
          }
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? "description-error" : undefined}
          className={`rounded-md border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-700 ${
            errors.description ? "border-rose-500" : "border-slate-300"
          }`}
        />
        {errors.description ? (
          <p id="description-error" className="text-sm text-rose-700">
            {errors.description}
          </p>
        ) : null}
      </div>
      <Select
        id="priority"
        name="priority"
        label="Priority"
        value={form.priority}
        onChange={(event) =>
          setForm((current) => ({
            ...current,
            priority: event.target.value as TicketPriority | "",
          }))
        }
        error={errors.priority}
      >
        <option value="">Select priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </Select>

      {mutation.isError ? (
        <p id="create-ticket-error" className="text-sm text-rose-700">
          The ticket could not be created. Check the fields and try again.
        </p>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Creating…" : "Create ticket"}
        </Button>
        <ButtonLink href={cancelHref} variant="secondary">
          Cancel
        </ButtonLink>
      </div>
    </form>
  );
}
