"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

import { UserMenu } from "@/components/auth/user-menu";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { dashboardNav } from "@/config/navigation";
import type { UserProfile } from "@/lib/auth/session";

type DashboardHeaderProps = {
  profile: UserProfile;
};

export function DashboardHeader({ profile }: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background px-4 md:px-6">
      <div className="flex items-center gap-3">
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open navigation</span>
              </Button>
            }
          />
          <SheetContent side="left" className="w-72 p-0">
            <SheetHeader className="border-b px-6 py-4">
              <SheetTitle>Agent Hub</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 p-4">
              {dashboardNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-muted"
                >
                  <item.icon className="h-4 w-4" />
                  {item.title}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
        <p className="text-sm text-muted-foreground md:hidden">Dashboard</p>
      </div>
      <UserMenu profile={profile} />
    </header>
  );
}
