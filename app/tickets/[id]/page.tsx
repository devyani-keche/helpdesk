import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { TicketDetail } from "@/components/tickets/TicketDetail";
import { createQueryClient } from "@/lib/query/client";
import { ticketKeys } from "@/lib/query/keys";
import { getTicketById, listNotes } from "@/lib/tickets/store";

export const dynamic = "force-dynamic";

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ticket = getTicketById(id);

  if (!ticket) {
    notFound();
  }

  const notes = listNotes(id);
  const queryClient: QueryClient = createQueryClient();
  await queryClient.prefetchQuery({
    queryKey: ticketKeys.detail(id),
    queryFn: async () => ({ ticket, notes }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="min-h-screen bg-slate-50">
        <main className="mx-auto max-w-3xl px-4 py-8">
          <TicketDetail
            ticketId={id}
            initialTicket={ticket}
            initialNotes={notes}
          />
        </main>
      </div>
    </HydrationBoundary>
  );
}
