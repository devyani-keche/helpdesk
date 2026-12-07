"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createNoteRequest,
  createTicketRequest,
  fetchTicket,
  fetchTickets,
  updateTicketRequest,
} from "@/lib/api/tickets";
import { ticketKeys } from "@/lib/query/keys";
import type {
  CreateNoteInput,
  CreateTicketInput,
  Ticket,
  TicketNote,
  UpdateTicketInput,
} from "@/types/ticket";

export function useTicketsQuery() {
  return useQuery({
    queryKey: ticketKeys.list(),
    queryFn: () => fetchTickets(),
  });
}

export function useTicketQuery(id: string) {
  return useQuery({
    queryKey: ticketKeys.detail(id),
    queryFn: () => fetchTicket(id),
    enabled: id.length > 0,
  });
}

export function useCreateTicketMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateTicketInput) => createTicketRequest(input),
    onSuccess: (ticket) => {
      queryClient.setQueryData(ticketKeys.detail(ticket.id), {
        ticket,
        notes: [],
      });
      void queryClient.invalidateQueries({ queryKey: ticketKeys.lists() });
    },
  });
}

export function useUpdateTicketMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateTicketInput) => updateTicketRequest(id, input),
    onSuccess: (ticket: Ticket) => {
      queryClient.setQueryData(
        ticketKeys.detail(id),
        (current: { ticket: Ticket; notes: TicketNote[] } | undefined) => ({
          ticket,
          notes: current?.notes ?? [],
        }),
      );
      void queryClient.invalidateQueries({ queryKey: ticketKeys.lists() });
    },
  });
}

export function useUpdateAnyTicketMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string;
      input: UpdateTicketInput;
    }) => updateTicketRequest(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ticketKeys.all });
    },
  });
}

export function useCreateNoteMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateNoteInput) => createNoteRequest(id, input),
    onSuccess: (notes) => {
      queryClient.setQueryData(
        ticketKeys.detail(id),
        (current: { ticket: Ticket; notes: typeof notes } | undefined) =>
          current
            ? { ...current, notes }
            : current,
      );
      void queryClient.invalidateQueries({ queryKey: ticketKeys.lists() });
    },
  });
}
