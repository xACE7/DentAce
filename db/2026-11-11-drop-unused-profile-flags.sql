-- ---------------------------------------------------------------------------
-- Drop the unused per-member visibility flags.
--
-- `show_tests` and `show_lectures` were added alongside `show_pdfs` so that a
-- member could be allowed or denied each content type individually. Only
-- `show_pdfs` was ever wired up — nothing in src/ reads the other two, and
-- every row has carried the default `true` since the columns were created.
--
-- The guard trigger copies both columns on a non-admin update, so it has to be
-- replaced BEFORE the columns can go. Run the whole file in one go.
--
-- Safe to re-run: every statement is idempotent.
-- ---------------------------------------------------------------------------

begin;

-- 1) Guard without the two dropped flags. `show_pdfs` and `banned` still
--    cannot be self-granted; admin updates (Members page) pass through.
create or replace function public.profiles_guard() returns trigger
  language plpgsql as $$
begin
  if tg_op = 'INSERT' then
    new.show_pdfs := false;
    new.banned    := coalesce(new.banned, false);
  elsif tg_op = 'UPDATE' and not public.is_admin() then
    new.show_pdfs := old.show_pdfs;
    new.banned    := old.banned;
  end if;
  return new;
end $$;

drop trigger if exists trg_profiles_guard on public.profiles;
create trigger trg_profiles_guard before insert or update on public.profiles
  for each row execute function public.profiles_guard();

-- 2) Now the columns are unreferenced and can go.
alter table public.profiles drop column if exists show_tests;
alter table public.profiles drop column if exists show_lectures;

commit;

-- ---------------------------------------------------------------------------
-- After running this, delete the matching lines from 2026-06-25-full-setup.sql
-- (the `show_tests` / `show_lectures` column definitions on lines 24-25 and
-- 35-36, and the two copy lines in profiles_guard) so a fresh setup from that
-- file does not recreate them.
-- ---------------------------------------------------------------------------
