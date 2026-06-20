-- Auto-create profile (and agency for agents) when a user signs up via Supabase Auth.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  user_role text;
  new_agency_id uuid;
  agency_name text;
  agency_slug text;
begin
  user_role := coalesce(new.raw_user_meta_data->>'role', 'agent');

  if user_role not in ('agent', 'supplier', 'admin') then
    user_role := 'agent';
  end if;

  agency_name := nullif(trim(new.raw_user_meta_data->>'agency_name'), '');

  if user_role = 'agent' and agency_name is not null then
    agency_slug :=
      lower(regexp_replace(agency_name, '[^a-zA-Z0-9]+', '-', 'g'))
      || '-'
      || substr(replace(new.id::text, '-', ''), 1, 8);

    insert into public.agencies (name, slug)
    values (agency_name, agency_slug)
    returning id into new_agency_id;
  end if;

  insert into public.profiles (id, email, full_name, role, agency_id)
  values (
    new.id,
    new.email,
    nullif(trim(new.raw_user_meta_data->>'full_name'), ''),
    user_role,
    new_agency_id
  );

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- Agency access for members
create policy "Agency members can read own agency"
  on public.agencies for select
  using (
    id in (
      select agency_id
      from public.profiles
      where id = auth.uid() and agency_id is not null
    )
  );

-- Admins can read all profiles (for future admin tooling)
create policy "Admins can read all profiles"
  on public.profiles for select
  using (
    exists (
      select 1
      from public.profiles admin_profile
      where admin_profile.id = auth.uid()
        and admin_profile.role = 'admin'
    )
  );
