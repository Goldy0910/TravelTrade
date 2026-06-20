import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getUserProfile } from "@/lib/auth/session";

const stats = [
  { label: "Active bookings", value: "—" },
  { label: "Marketplace products", value: "—" },
  { label: "Clients", value: "—" },
  { label: "Revenue (MTD)", value: "—" },
];

export default async function DashboardPage() {
  const profile = await getUserProfile();

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome${profile?.fullName ? `, ${profile.fullName.split(" ")[0]}` : ""}`}
        description="Monitor agency performance and jump into key workflows."
        actions={
          profile ? (
            <Badge variant="secondary" className="capitalize">
              {profile.role}
            </Badge>
          ) : null
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-3xl">{stat.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>
            Signed in as {profile?.email ?? "unknown"} with the{" "}
            <span className="capitalize">{profile?.role ?? "agent"}</span> role.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          {profile?.role === "supplier"
            ? "Use Marketplace to manage your published inventory."
            : "Browse the marketplace to source products for your clients."}
        </CardContent>
      </Card>
    </div>
  );
}
