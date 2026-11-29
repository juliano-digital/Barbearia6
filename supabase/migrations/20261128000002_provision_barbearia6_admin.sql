create or replace function public.provision_barber6_admin()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public, auth
as $$
begin
  if lower(new.email) in ('barber6@gmail.com', 'barbearia6@gmail.com') then
    insert into public.admin_profiles (id, display_name, role, active)
    values (new.id, 'Administrador', 'admin', true)
    on conflict (id) do update
      set display_name = excluded.display_name,
          role = excluded.role,
          active = true,
          updated_at = now();
  elsif tg_op = 'UPDATE'
    and lower(old.email) in ('barber6@gmail.com', 'barbearia6@gmail.com') then
    update public.admin_profiles
    set active = false, updated_at = now()
    where id = old.id;
  end if;

  return new;
end;
$$;

insert into public.admin_profiles (id, display_name, role, active)
select id, 'Administrador', 'admin', true
from auth.users
where lower(email) in ('barber6@gmail.com', 'barbearia6@gmail.com')
on conflict (id) do update
  set display_name = excluded.display_name,
      role = excluded.role,
      active = true,
      updated_at = now();

grant usage on schema public to authenticated;
grant select on table public.admin_profiles to authenticated;
