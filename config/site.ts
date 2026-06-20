export const siteConfig = {
  name: "TravelAgent Marketplace",
  description:
    "B2B travel marketplace connecting travel agents with suppliers, packages, and booking tools.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  links: {
    support: "mailto:support@travelagent.market",
  },
} as const;
