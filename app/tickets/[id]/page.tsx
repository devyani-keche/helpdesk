import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { TicketDetail } from "@/components/tickets/TicketDetail";
import { createQueryClient } from "@/lib/query/client";
import { ticketKeys } from "@/lib/query/keys";
import {
  DEMO_COOKIE,
  findSnapshotTicket,
  mergeNotes,
  parseSnapshot,
  pickTicket,
} from "@/lib/tickets/demoCookie";
import { getTicketById, listNotes } from "@/lib/tickets/store";

export const dynamic = "force-dynamic";

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cookieStore = await cookies();
  const snapshot = parseSnapshot(cookieStore.get(DEMO_COOKIE)?.value);
  const ticket = pickTicket(getTicketById(id), findSnapshotTicket(snapshot, id));

  if (!ticket) {
    notFound();
  }

  const notes = mergeNotes(listNotes(id), snapshot.notes[id] ?? []);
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
