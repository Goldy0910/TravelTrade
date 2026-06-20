import { PageHeader } from "@/components/shared/page-header";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SuppliersPage() {
  return (
    <div className="container mx-auto space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        title="For suppliers"
        description="Publish inventory to a network of verified travel agents and manage B2B distribution."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Reach agent networks</CardTitle>
            <CardDescription>
              List packages, hotels, and experiences where agents already search and book.
            </CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Manage availability</CardTitle>
            <CardDescription>
              Control pricing, inventory windows, and agency-specific rate plans.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
