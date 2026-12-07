-- עדכון לדו״ח שעות: שדות אגף/מחלקה ורשות לחותמת המנהל/ת. להרצה פעם אחת אחרי supabase-hours-schema.sql.
alter table public.hours_reports add column if not exists department text check (char_length(department) <= 120);
alter table public.hours_reports add column if not exists city text check (char_length(city) <= 60);

drop function if exists public.submit_hours_report(text,text,text,text,int,int,int,int,jsonb,text,text,text);

create or replace function public.submit_hours_report(
  p_name text, p_tz text, p_institution text, p_contractor text,
  p_month int, p_year int, p_total_minutes int, p_work_days int,
  p_rows jsonb, p_manager text, p_department text, p_city text, p_notes text, p_signature text
) returns bigint
language plpgsql security definer set search_path = public as $$
declare new_id bigint;
begin
  if coalesce(trim(p_name),'') = '' then raise exception 'חסר שם עובד/ת'; end if;
  if coalesce(trim(p_manager),'') = '' or coalesce(trim(p_department),'') = '' then raise exception 'חסרים שם המנהל/ת והאגף'; end if;
  if coalesce(p_signature,'') not like 'data:image/png;base64,%' then raise exception 'חסרה חתימה ידנית של המנהל/ת'; end if;
  if jsonb_typeof(p_rows) <> 'array' or jsonb_array_length(p_rows) > 31 then raise exception 'טבלה לא תקינה'; end if;
  insert into public.hours_reports(employee_name, tz, institution, contractor, month, year, total_minutes, work_days, rows, manager_name, department, city, notes, signature)
  values (trim(p_name), nullif(trim(p_tz),''), nullif(trim(p_institution),''), nullif(trim(p_contractor),''),
          p_month, p_year, greatest(0, coalesce(p_total_minutes,0)), greatest(0, coalesce(p_work_days,0)),
          p_rows, trim(p_manager), trim(p_department), nullif(trim(p_city),''), nullif(trim(p_notes),''), p_signature)
  returning id into new_id;
  return new_id;
end $$;
revoke all on function public.submit_hours_report(text,text,text,text,int,int,int,int,jsonb,text,text,text,text,text) from public;
grant execute on function public.submit_hours_report(text,text,text,text,int,int,int,int,jsonb,text,text,text,text,text) to anon, authenticated;
