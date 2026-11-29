create or replace function public.provision_barber6_admin()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public, auth
as $$
begin
  if lower(new.email) = 'barber6@gmail.com' then
    insert into public.admin_profiles (id, display_name, role, active)
    values (new.id, 'Administrador', 'admin', true)
    on conflict (id) do update
      set display_name = excluded.display_name,
          role = excluded.role,
          active = true,
          updated_at = now();
  elsif tg_op = 'UPDATE' and lower(old.email) = 'barber6@gmail.com' then
    update public.admin_profiles
    set active = false, updated_at = now()
    where id = old.id;
  end if;

  return new;
end;
$$;

drop trigger if exists provision_barber6_admin_after_insert on auth.users;
create trigger provision_barber6_admin_after_insert
after insert on auth.users
for each row execute function public.provision_barber6_admin();

drop trigger if exists provision_barber6_admin_after_email_update on auth.users;
create trigger provision_barber6_admin_after_email_update
after update of email on auth.users
for each row execute function public.provision_barber6_admin();

insert into public.admin_profiles (id, display_name, role, active)
select id, 'Administrador', 'admin', true
from auth.users
where lower(email) = 'barber6@gmail.com'
on conflict (id) do update
  set display_name = excluded.display_name,
      role = excluded.role,
      active = true,
      updated_at = now();
