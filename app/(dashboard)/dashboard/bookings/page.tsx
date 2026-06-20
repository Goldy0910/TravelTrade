import { Building2 } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";

export default function BookingsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Bookings"
        description="Track reservations, payments, and trip status across your agency."
      />
      <EmptyState
        icon={Building2}
        title="No bookings yet"
        description="Confirmed and pending bookings will be listed here."
      />
    </div>
  );
}
