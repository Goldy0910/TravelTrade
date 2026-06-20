import { ShoppingBag } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";

export default function MarketplacePage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Marketplace"
        description="Browse supplier inventory and add products to your agency catalog."
      />
      <EmptyState
        icon={ShoppingBag}
        title="No products yet"
        description="Marketplace listings will appear here once suppliers publish inventory."
      />
    </div>
  );
}
