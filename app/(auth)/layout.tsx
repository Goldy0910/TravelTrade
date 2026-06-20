import Link from "next/link";

import { siteConfig } from "@/config/site";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <Link
        href="/"
        className="mb-8 text-lg font-semibold tracking-tight hover:underline"
      >
        {siteConfig.name}
      </Link>
      {children}
    </div>
  );
}
