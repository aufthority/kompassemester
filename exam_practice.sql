-- Kompas Semester: final exam practice progress
--   labs/exam-practice/<course>/  (first set: phch4112-c52)
-- One row per student per practice set. The page saves its whole state
-- (so students can continue on another device) plus a few summary columns
-- for the educator: which sections are done and the Section 3 first-try score.
-- Practice only: nothing here feeds Kompas points or CA marks.
-- Safe to run again.

create table if not exists public.exam_practice_progress (
  student_id   uuid        not null default auth.uid() references auth.users(id) on delete cascade,
  practice_set text        not null,
  course_id    uuid        references public.courses(id) on delete set null,
  state        jsonb       not null default '{}'::jsonb,
  section_done smallint    not null default 0 check (section_done between 0 and 3),
  s3_score     integer,
  s3_max       integer,
  s3_by_clo    jsonb,
  updated_at   timestamptz not null default now(),
  primary key (student_id, practice_set)
);

alter table public.exam_practice_progress enable row level security;

drop policy if exists exam_practice_select_own_or_educator on public.exam_practice_progress;
create policy exam_practice_select_own_or_educator on public.exam_practice_progress
  for select to authenticated using (student_id = (select auth.uid()) or (select public.is_educator()));

drop policy if exists exam_practice_insert_own on public.exam_practice_progress;
create policy exam_practice_insert_own on public.exam_practice_progress
  for insert to authenticated with check (student_id = (select auth.uid()));

drop policy if exists exam_practice_update_own on public.exam_practice_progress;
create policy exam_practice_update_own on public.exam_practice_progress
  for update to authenticated using (student_id = (select auth.uid())) with check (student_id = (select auth.uid()));

create index if not exists exam_practice_progress_set_idx on public.exam_practice_progress (practice_set, course_id);
