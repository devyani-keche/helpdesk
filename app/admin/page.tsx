import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { cookies } from "next/headers";
import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { createQueryClient } from "@/lib/query/client";
import { ticketKeys } from "@/lib/query/keys";
import { DEMO_COOKIE, mergeTickets, parseSnapshot } from "@/lib/tickets/demoCookie";
import { listTickets } from "@/lib/tickets/store";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const queryClient: QueryClient = createQueryClient();
  const cookieStore = await cookies();
  const tickets = mergeTickets(
    listTickets(),
    parseSnapshot(cookieStore.get(DEMO_COOKIE)?.value),
  );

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
