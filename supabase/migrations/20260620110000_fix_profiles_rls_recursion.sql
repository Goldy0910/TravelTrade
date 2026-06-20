-- Fix infinite recursion in profiles/agencies RLS policies.
-- Policies must not subquery the same table they protect; use security definer helpers instead.

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

create or replace function public.auth_profile_agency_id()
returns uuid
language sql
security definer
set search_path = public
stable
as $$
  select agency_id
  from public.profiles
  where id = auth.uid();
$$;

drop policy if exists "Admins can read all profiles" on public.profiles;

create policy "Admins can read all profiles"
  on public.profiles for select
  using (public.is_admin());

drop policy if exists "Agency members can read own agency" on public.agencies;

create policy "Agency members can read own agency"
  on public.agencies for select
  using (id = public.auth_profile_agency_id());
