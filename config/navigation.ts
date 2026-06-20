import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Building2,
  Settings,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  description?: string;
};

export const dashboardNav: NavItem[] = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Agency performance and quick actions",
  },
  {
    title: "Marketplace",
    href: "/dashboard/marketplace",
    icon: ShoppingBag,
    description: "Browse and source travel products",
  },
  {
    title: "Products",
    href: "/dashboard/products",
    icon: Package,
    description: "Manage your catalog and packages",
  },
  {
    title: "Bookings",
    href: "/dashboard/bookings",
    icon: Building2,
    description: "Track reservations and itineraries",
  },
  {
    title: "Clients",
    href: "/dashboard/clients",
    icon: Users,
    description: "Manage client relationships",
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
    description: "Agency profile and preferences",
  },
];

export const marketingNav = [
  { title: "Features", href: "/#features" },
  { title: "Pricing", href: "/pricing" },
  { title: "For Suppliers", href: "/suppliers" },
] as const;
