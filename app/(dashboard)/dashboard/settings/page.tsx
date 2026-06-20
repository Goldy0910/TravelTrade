import { PageHeader } from "@/components/shared/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Settings"
        description="Agency profile, team members, notifications, and billing."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Agency profile</CardTitle>
            <CardDescription>
              Business name, logo, contact details, and IATA credentials.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Profile settings form goes here.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Team & roles</CardTitle>
            <CardDescription>
              Invite agents and configure access for your organization.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Team management UI goes here.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
