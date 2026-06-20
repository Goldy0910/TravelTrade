# Travel Agent Marketplace

B2B travel marketplace for travel agents — source supplier inventory, manage bookings, and run your agency from one platform.

## Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui**
- **Supabase** (authentication and database)

## Project structure

```
travel-agent-marketplace/
├── app/
│   ├── (marketing)/          # Public pages: home, pricing, suppliers
│   ├── (auth)/               # Login, register, OAuth callback
│   ├── (dashboard)/          # Authenticated agent workspace
│   └── api/                  # Route handlers
├── components/
│   ├── ui/                   # shadcn/ui primitives
│   ├── layout/               # Headers, sidebars, footers
│   ├── auth/                 # Auth forms
│   ├── marketplace/          # Domain-specific UI
│   ├── shared/               # Reusable cross-cutting components
│   └── providers/            # Theme and app context
├── config/                   # Site metadata and navigation
├── features/                 # Feature modules (domain logic)
├── hooks/                    # Client hooks
├── lib/
│   ├── supabase/             # Browser and server clients
│   └── validations/          # Zod schemas
├── services/                 # Data access and integrations
├── supabase/
│   ├── migrations/           # SQL migrations
│   └── config.toml           # Local Supabase config
└── types/                    # Shared TypeScript types
```

## Getting started

```bash
cd travel-agent-marketplace
cp .env.local.example .env.local
# Add your Supabase URL and anon key
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Copy `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` into `.env.local`.
3. Set `NEXT_PUBLIC_SITE_URL=http://localhost:3000` in `.env.local`.
4. In Supabase **Authentication → URL configuration**, set:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/callback`
5. Apply migrations with the Supabase CLI: `supabase db push`.

## Authentication

- **Login:** `/login` — email/password via Supabase Auth
- **Signup:** `/register` — choose **agent** or **supplier**; agents also create an agency
- **Logout:** user menu in the dashboard header
- **Protected routes:** `/dashboard/*` requires a session (enforced in `proxy.ts` and the dashboard layout)

### User roles

Roles are stored in `public.profiles.role`:

| Role       | How assigned                                      |
| ---------- | ------------------------------------------------- |
| `agent`    | Default signup type; creates agency + profile     |
| `supplier` | Selected at signup; profile only (no agency)      |
| `admin`    | Assign manually in Supabase (not public signup)   |

To promote a user to admin:

```sql
update public.profiles set role = 'admin' where email = 'you@example.com';
```

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |

## Routes

| Path                     | Description          |
| ------------------------ | -------------------- |
| `/`                      | Marketing homepage   |
| `/pricing`               | Pricing              |
| `/suppliers`             | Supplier landing     |
| `/login`                 | Sign in              |
| `/register`              | Create agency account|
| `/dashboard`             | Agent overview       |
| `/dashboard/marketplace` | Browse inventory     |
| `/dashboard/products`    | Agency catalog       |
| `/dashboard/bookings`    | Reservations         |
| `/dashboard/clients`     | Client CRM           |
| `/dashboard/settings`    | Agency settings      |
