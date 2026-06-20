export type UserRole = "agent" | "supplier" | "admin";

export type AgencyProfile = {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  country: string;
  createdAt: string;
};

export type MarketplaceProduct = {
  id: string;
  title: string;
  category: "flight" | "hotel" | "package" | "activity" | "transfer";
  supplierName: string;
  destination: string;
  basePrice: number;
  currency: string;
  status: "draft" | "published" | "archived";
};

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

export type Booking = {
  id: string;
  reference: string;
  clientName: string;
  productTitle: string;
  status: BookingStatus;
  totalAmount: number;
  currency: string;
  travelDate: string;
  createdAt: string;
};

export type { UserProfile } from "@/lib/auth/session";
