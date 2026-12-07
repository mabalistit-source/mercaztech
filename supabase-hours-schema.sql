-- דו״ח שעות חודשי: טבלת הדיווחים + הרשאות. להרצה חד-פעמית ב-SQL Editor של Supabase.
-- לא נוגע בטבלאות האחרות (activities, hive_*). אפשר להריץ שוב בבטחה.
-- אבטחה:
--   * עובדים (בלי התחברות) יכולים רק לשלוח דיווח, דרך הפונקציה submit_hours_report. הם לא יכולים לקרוא דיווחים.
--   * רק משתמשים מחוברים שהמייל שלהם מופיע בטבלת hours_admins יכולים לראות ולמחוק דיווחים.

create table if not exists public.hours_admins (
  email text primary key
);
alter table public.hours_admins enable row level security;
revoke all on public.hours_admins from anon, authenticated;

-- ⬇️ המייל שאיתו המנהלת מתחברת ל-Supabase (Authentication → Users). אפשר להוסיף עוד שורות.
insert into public.hours_admins(email) values ('mabalistit@gmail.com') on conflict do nothing;

create table if not exists public.hours_reports (
  id            bigint generated always as identity primary key,
  employee_name text not null check (char_length(employee_name) between 1 and 80),
  tz            text check (char_length(tz) <= 12),
  institution   text check (char_length(institution) <= 120),
  contractor    text check (char_length(contractor) <= 120),
  month         int  not null check (month between 1 and 12),
  year          int  not null check (year between 2020 and 2040),
  total_minutes int  not null default 0 check (total_minutes between 0 and 44640),
  work_days     int  not null default 0 check (work_days between 0 and 31),
  rows          jsonb not null default '[]'::jsonb,
  manager_name  text check (char_length(manager_name) <= 80),
  notes         text check (char_length(notes) <= 2000),
  signature     text check (char_length(signature) <= 400000),
  submitted_at  timestamptz not null default now()
);
create index if not exists hours_reports_period on public.hours_reports(year, month);
alter table public.hours_reports enable row level security;

create or replace function public.is_hours_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.hours_admins where lower(email) = lower(coalesce(auth.jwt()->>'email','')));
$$;
grant execute on function public.is_hours_admin() to anon, authenticated;

revoke all on public.hours_reports from anon;
grant select, delete on public.hours_reports to authenticated;

drop policy if exists hours_admin_read on public.hours_reports;
create policy hours_admin_read on public.hours_reports for select to authenticated using (public.is_hours_admin());
drop policy if exists hours_admin_delete on public.hours_reports;
create policy hours_admin_delete on public.hours_reports for delete to authenticated using (public.is_hours_admin());

-- שליחת דיווח (פתוח לכולם, כתיבה בלבד)
create or replace function public.submit_hours_report(
  p_name text, p_tz text, p_institution text, p_contractor text,
  p_month int, p_year int, p_total_minutes int, p_work_days int,
  p_rows jsonb, p_manager text, p_notes text, p_signature text
) returns bigint
language plpgsql security definer set search_path = public as $$
declare new_id bigint;
begin
  if coalesce(trim(p_name),'') = '' then raise exception 'חסר שם עובד/ת'; end if;
  if jsonb_typeof(p_rows) <> 'array' or jsonb_array_length(p_rows) > 31 then raise exception 'טבלה לא תקינה'; end if;
  if p_signature is not null and p_signature <> '' and p_signature not like 'data:image/png;base64,%' then raise exception 'חתימה לא תקינה'; end if;
  insert into public.hours_reports(employee_name, tz, institution, contractor, month, year, total_minutes, work_days, rows, manager_name, notes, signature)
  values (trim(p_name), nullif(trim(p_tz),''), nullif(trim(p_institution),''), nullif(trim(p_contractor),''),
          p_month, p_year, greatest(0, coalesce(p_total_minutes,0)), greatest(0, coalesce(p_work_days,0)),
          p_rows, nullif(trim(p_manager),''), nullif(trim(p_notes),''), nullif(p_signature,''))
  returning id into new_id;
  return new_id;
end $$;
revoke all on function public.submit_hours_report(text,text,text,text,int,int,int,int,jsonb,text,text,text) from public;
grant execute on function public.submit_hours_report(text,text,text,text,int,int,int,int,jsonb,text,text,text) to anon, authenticated;
