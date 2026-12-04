-- Page view counter (used by sarrai-hezi-cv.html).
-- Run once in Supabase: SQL Editor → New query → paste → Run.

create table if not exists public.page_views (
  page  text primary key,
  views bigint not null default 0
);

-- No direct table access for visitors; they go through the function below only.
alter table public.page_views enable row level security;

-- p_inc = true  → count this visit and return the new total
-- p_inc = false → just return the current total
create or replace function public.page_view_hit(p_page text, p_inc boolean default true)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare v bigint;
begin
  if p_page !~ '^[a-z0-9-]{1,60}$' then
    return null;
  end if;
  if p_inc then
    insert into public.page_views (page, views) values (p_page, 1)
    on conflict (page) do update set views = public.page_views.views + 1
    returning views into v;
  else
    select views into v from public.page_views where page = p_page;
  end if;
  return coalesce(v, 0);
end;
$$;

revoke all on function public.page_view_hit(text, boolean) from public;
grant execute on function public.page_view_hit(text, boolean) to anon, authenticated;
