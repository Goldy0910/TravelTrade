import { PageHeader } from "@/components/shared/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const plans = [
  {
    name: "Starter",
    price: "$49",
    description: "For solo agents and boutique agencies getting started.",
    features: ["Up to 3 team members", "Marketplace access", "Basic reporting"],
  },
  {
    name: "Growth",
    price: "$149",
    description: "For growing agencies with higher booking volume.",
    features: [
      "Up to 15 team members",
      "Priority supplier rates",
      "Client CRM",
      "API access",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large agencies and franchise networks.",
    features: [
      "Unlimited team members",
      "Dedicated account manager",
      "Custom integrations",
      "SLA support",
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="container mx-auto space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        title="Simple, transparent pricing"
        description="Choose a plan that fits your agency. All plans include secure authentication and mobile-ready dashboards."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name} className="flex flex-col">
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <p className="pt-2 text-3xl font-semibold">{plan.price}</p>
            </CardHeader>
            <CardContent className="mt-auto space-y-2 text-sm text-muted-foreground">
              {plan.features.map((feature) => (
                <p key={feature}>• {feature}</p>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
