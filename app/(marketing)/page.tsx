import Link from "next/link";
import { ArrowRight, Globe2, ShieldCheck, Zap } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Globe2,
    title: "Global inventory",
    description:
      "Source flights, hotels, packages, and activities from verified suppliers worldwide.",
  },
  {
    icon: Zap,
    title: "Agent-first workflow",
    description:
      "Quote, book, and manage client trips from one dashboard built for travel agencies.",
  },
  {
    icon: ShieldCheck,
    title: "B2B trust layer",
    description:
      "Agency profiles, supplier verification, and secure authentication for your team.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="container mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-primary">
            B2B Travel Marketplace
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            The operating system for modern travel agents
          </h1>
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
            Discover supplier inventory, manage bookings, and grow your agency
            on a platform designed for professional travel businesses.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/register" className={cn(buttonVariants({ size: "lg" }))}>
              Start free trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              View pricing
            </Link>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="border-y bg-muted/30 py-16 sm:py-20"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight">
              Built for agency teams
            </h2>
            <p className="mt-3 text-muted-foreground">
              Everything you need to source products and serve clients at scale.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
          <CardContent className="flex flex-col items-start gap-4 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-2xl font-semibold">Ready to list your inventory?</h3>
              <p className="mt-2 max-w-xl text-muted-foreground">
                Suppliers can onboard packages and reach thousands of travel agents.
              </p>
            </div>
            <Link
              href="/suppliers"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              Become a supplier
            </Link>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
