import { ButtonLink } from "@/components/ui/Button";

export default function TicketNotFound() {
  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-sm font-semibold text-blue-700">404</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">
          Ticket not found
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          This ID is not in the current demo data. Tickets created after a
          server restart are also cleared.
        </p>
        <div className="mt-6 flex justify-center">
          <ButtonLink href="/">Back to dashboard</ButtonLink>
        </div>
      </main>
    </div>
  );
}
