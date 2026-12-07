import { CreateTicketForm } from "@/components/tickets/CreateTicketForm";
import { Card } from "@/components/ui/Card";

export default function NewTicketPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto max-w-2xl px-4 py-8">
        <Card className="p-6">
          <h1 className="text-2xl font-semibold text-slate-900">
            Create ticket
          </h1>
          <p className="mt-2 mb-6 text-sm text-slate-600">
            New tickets are stored in memory for this demo and start as Open.
          </p>
          <CreateTicketForm />
        </Card>
      </main>
    </div>
  );
}
