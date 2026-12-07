import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { createQueryClient } from "@/lib/query/client";
import { ticketKeys } from "@/lib/query/keys";
import { listTickets } from "@/lib/tickets/store";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const queryClient: QueryClient = createQueryClient();
  const tickets = listTickets();

  await queryClient.prefetchQuery({
    queryKey: ticketKeys.list(),
    queryFn: async () => tickets,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DashboardClient />
    </HydrationBoundary>
  );
}
