import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { PortalClient } from "@/components/portal/PortalClient";
import { createQueryClient } from "@/lib/query/client";
import { ticketKeys } from "@/lib/query/keys";
import { listTickets } from "@/lib/tickets/store";

export const dynamic = "force-dynamic";

export default async function PortalPage() {
  const queryClient: QueryClient = createQueryClient();
  const tickets = listTickets();

  await queryClient.prefetchQuery({
    queryKey: ticketKeys.list(),
    queryFn: async () => tickets,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PortalClient />
    </HydrationBoundary>
  );
}
