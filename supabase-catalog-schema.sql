-- קטלוג השירותים של שרי חזי: טבלת הפניות + הרשאות. להרצה חד-פעמית ב-SQL Editor של Supabase.
-- לא נוגע בטבלאות האחרות (activities, hive_*, hours_*). אפשר להריץ שוב בבטחה.
-- אבטחה:
--   * גולשים יכולים רק לשלוח פנייה, דרך הפונקציה submit_catalog_inquiry. הם לא יכולים לקרוא פניות.
--   * רק מי שמחובר עם מייל שמופיע בטבלת catalog_admins יכול לראות, לעדכן ולמחוק פניות.

create table if not exists public.catalog_admins (
  email text primary key
);
alter table public.catalog_admins enable row level security;
revoke all on public.catalog_admins from anon, authenticated;

-- ⬇️ המייל שאיתו מתחברים למרחב הניהול (Authentication → Users). אפשר להוסיף עוד שורות.
insert into public.catalog_admins(email) values ('mabalistit@gmail.com') on conflict do nothing;

create table if not exists public.catalog_inquiries (
  id         bigint generated always as identity primary key,
  name       text not null check (char_length(name) between 1 and 80),
  org        text check (char_length(org) <= 120),
  phone      text check (char_length(phone) <= 30),
  email      text check (char_length(email) <= 160),
  message    text check (char_length(message) <= 3000),
  items      jsonb not null default '[]'::jsonb,
  estimate   text check (char_length(estimate) <= 300),
  status     text not null default 'new' check (status in ('new','progress','done')),
  admin_note text check (char_length(admin_note) <= 3000),
  created_at timestamptz not null default now()
);
create index if not exists catalog_inquiries_created on public.catalog_inquiries(created_at desc);
alter table public.catalog_inquiries enable row level security;

create or replace function public.is_catalog_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.catalog_admins where lower(email) = lower(coalesce(auth.jwt()->>'email','')));
$$;
revoke all on function public.is_catalog_admin() from public;
grant execute on function public.is_catalog_admin() to anon, authenticated;

revoke all on public.catalog_inquiries from anon, authenticated;
grant select, delete on public.catalog_inquiries to authenticated;
grant update (status, admin_note) on public.catalog_inquiries to authenticated;

drop policy if exists catalog_admin_read on public.catalog_inquiries;
create policy catalog_admin_read on public.catalog_inquiries for select to authenticated using (public.is_catalog_admin());
drop policy if exists catalog_admin_update on public.catalog_inquiries;
create policy catalog_admin_update on public.catalog_inquiries for update to authenticated using (public.is_catalog_admin()) with check (public.is_catalog_admin());
drop policy if exists catalog_admin_delete on public.catalog_inquiries;
create policy catalog_admin_delete on public.catalog_inquiries for delete to authenticated using (public.is_catalog_admin());

-- שליחת פנייה (פתוח לכולם, כתיבה בלבד)
create or replace function public.submit_catalog_inquiry(
  p_name text, p_org text, p_phone text, p_email text, p_message text, p_items jsonb, p_estimate text
) returns void
language plpgsql security definer set search_path = public as $$
declare v_items jsonb := coalesce(p_items, '[]'::jsonb);
begin
  if coalesce(trim(p_name),'') = '' then raise exception 'missing_name'; end if;
  if coalesce(trim(p_phone),'') = '' and coalesce(trim(p_email),'') = '' then raise exception 'missing_contact'; end if;
  if jsonb_typeof(v_items) <> 'array' then raise exception 'bad_items'; end if;
  if jsonb_array_length(v_items) > 30 or char_length(v_items::text) > 6000
     or exists (select 1 from jsonb_array_elements(v_items) e where jsonb_typeof(e) <> 'string') then raise exception 'bad_items'; end if;
  -- הגנה מהצפה: עד 60 פניות בשעה בסך הכול
  if (select count(*) from catalog_inquiries where created_at > now() - interval '1 hour') >= 60 then raise exception 'too_many'; end if;
  insert into catalog_inquiries(name, org, phone, email, message, items, estimate)
  values (trim(p_name), nullif(trim(p_org),''), nullif(trim(p_phone),''), nullif(trim(p_email),''),
          nullif(trim(p_message),''), v_items, nullif(trim(p_estimate),''));
end $$;
revoke all on function public.submit_catalog_inquiry(text,text,text,text,text,jsonb,text) from public;
grant execute on function public.submit_catalog_inquiry(text,text,text,text,text,jsonb,text) to anon, authenticated;

-- שה-API יכיר מיד את הפונקציה החדשה
notify pgrst, 'reload schema';
