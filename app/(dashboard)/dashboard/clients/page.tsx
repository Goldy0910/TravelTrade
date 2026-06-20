import { Users } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";

export default function ClientsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Clients"
        description="Manage traveler profiles, preferences, and communication history."
      />
      <EmptyState
        icon={Users}
        title="No clients yet"
        description="Import or add clients to start building itineraries and quotes."
      />
    </div>
  );
}
