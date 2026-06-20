import { Package } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";

export default function ProductsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Products"
        description="Create and manage packages, markups, and agency-specific offerings."
      />
      <EmptyState
        icon={Package}
        title="Your catalog is empty"
        description="Add products from the marketplace or create custom packages for clients."
      />
    </div>
  );
}
