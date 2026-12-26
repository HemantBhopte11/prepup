-- PrepUp Phase 6 Database Schema: PostgreSQL + pgvector + Supabase Auth + Storage + RLS

create extension if not exists pgcrypto;
create extension if not exists vector;

-- 1. Academic Taxonomy
create table if not exists public.universities (
  id text primary key,
  slug text unique not null,
  short_name text not null,
  full_name text not null,
  location text not null,
  state text not null,
  scheme_label text not null,
  status text not null check (status in ('Active', 'Expanding')) default 'Active',
  overview text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.branches (
  id text primary key,
  university_id text not null references public.universities(id) on delete cascade,
  slug text not null,
  code text not null,
  name text not null,
  short_name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.academic_schemes (
  id text primary key,
  university_id text not null references public.universities(id) on delete cascade,
  name text not null,
  effective_years text not null,
  grading_model text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.semesters (
  id text primary key,
  branch_id text not null references public.branches(id) on delete cascade,
  number int not null check (number between 1 and 10),
  label text not null
);

create table if not exists public.subjects (
  id text primary key,
  university_id text not null references public.universities(id) on delete cascade,
  branch_id text not null references public.branches(id) on delete cascade,
  slug text unique not null,
  code text not null,
  name text not null,
  semester int not null check (semester between 1 and 10),
  credits int not null default 4,
  total_papers_indexed int not null default 0,
  overview text not null default '',
  important_topics jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.chapters (
  id text primary key,
  subject_id text not null references public.subjects(id) on delete cascade,
  slug text not null,
  number int not null,
  title text not null,
  overview text not null default '',
  topics jsonb not null default '[]'::jsonb,
  unique (subject_id, slug)
);

-- 2. Previous-Year Question Papers & Extraction Queue
create table if not exists public.question_papers (
  id text primary key,
  university_id text not null references public.universities(id) on delete cascade,
  branch_id text not null references public.branches(id) on delete cascade,
  subject_id text not null references public.subjects(id) on delete cascade,
  semester int not null,
  year int not null,
  session text not null check (session in ('May/June', 'Nov/Dec')),
  exam_date_label text not null,
  duration text not null default '3 Hours',
  max_marks int not null default 70,
  storage_path text,
  processing_status text not null check (
    processing_status in ('Queued', 'Extracting Text', 'OCR Fallback', 'Extracted', 'Grouped', 'Failed')
  ) default 'Queued',
  extracted_text text,
  sections_json jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 3. Master Questions, Variations & pgvector Semantic Embeddings
create table if not exists public.master_questions (
  id text primary key,
  subject_id text not null references public.subjects(id) on delete cascade,
  chapter_id text not null references public.chapters(id) on delete cascade,
  topic text not null,
  master_question text not null,
  marks int not null default 7,
  appeared_in_papers int not null default 1,
  total_available_papers int not null default 1,
  priority text not null check (priority in ('high', 'medium', 'standard')) default 'standard',
  flagged_for_review boolean not null default false,
  embedding vector(1536),
  created_at timestamptz not null default now()
);

create index if not exists master_questions_embedding_idx
  on public.master_questions
  using hnsw (embedding vector_cosine_ops);

create table if not exists public.question_variations (
  id uuid primary key default gen_random_uuid(),
  master_question_id text references public.master_questions(id) on delete set null,
  paper_id text references public.question_papers(id) on delete set null,
  subject_id text not null references public.subjects(id) on delete cascade,
  year text not null,
  session text not null,
  marks int not null default 7,
  original_wording text not null,
  similarity_score numeric(5,2),
  flagged_for_review boolean not null default false,
  created_at timestamptz not null default now()
);

-- 4. Exam-Ready Answers & Publishing Lifecycle
create table if not exists public.answers (
  id text primary key,
  master_question_id text unique not null references public.master_questions(id) on delete cascade,
  status text not null check (
    status in ('Draft', 'AI Generated', 'Under Review', 'Verified', 'Published')
  ) default 'Draft',
  summary text not null default '',
  sections_json jsonb not null default '[]'::jsonb,
  diagram_kind text,
  table_json jsonb,
  references_list jsonb not null default '[]'::jsonb,
  key_takeaways jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 5. Async Background Jobs (PDF/OCR Extraction, Grouping, Embeddings, AI Answer Drafting)
create table if not exists public.background_jobs (
  id uuid primary key default gen_random_uuid(),
  job_type text not null check (
    job_type in ('pdf_extract', 'ocr_fallback', 'semantic_group', 'generate_embeddings', 'generate_answer')
  ),
  status text not null check (status in ('queued', 'processing', 'completed', 'failed')) default 'queued',
  payload jsonb not null default '{}'::jsonb,
  result jsonb,
  error_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Student Profiles & Activity
create table if not exists public.student_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('student', 'admin')) default 'student',
  university_id text references public.universities(id),
  branch_id text references public.branches(id),
  semester int not null default 3,
  target_exam_session text not null default 'May/June 2025',
  updated_at timestamptz not null default now()
);

create table if not exists public.student_bookmarks (
  user_id uuid not null references auth.users(id) on delete cascade,
  master_question_id text not null references public.master_questions(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, master_question_id)
);

create table if not exists public.student_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  master_question_id text not null references public.master_questions(id) on delete cascade,
  studied boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key (user_id, master_question_id)
);

create table if not exists public.student_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id text references public.subjects(id) on delete set null,
  master_question_id text references public.master_questions(id) on delete set null,
  title text not null,
  content text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.student_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_id text references public.subjects(id) on delete cascade,
  master_question_id text references public.master_questions(id) on delete cascade,
  viewed_at timestamptz not null default now()
);

create table if not exists public.student_downloads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  master_question_id text not null references public.master_questions(id) on delete cascade,
  downloaded_at timestamptz not null default now()
);

-- 7. Semantic Search RPC using pgvector cosine distance
create or replace function public.match_master_questions(
  query_embedding vector(1536),
  match_threshold float default 0.5,
  match_count int default 8,
  filter_subject_id text default null
)
returns table (
  id text,
  subject_id text,
  chapter_id text,
  topic text,
  master_question text,
  marks int,
  appeared_in_papers int,
  total_available_papers int,
  priority text,
  similarity float
)
language sql
stable
as $$
  select
    mq.id,
    mq.subject_id,
    mq.chapter_id,
    mq.topic,
    mq.master_question,
    mq.marks,
    mq.appeared_in_papers,
    mq.total_available_papers,
    mq.priority,
    1 - (mq.embedding <=> query_embedding) as similarity
  from public.master_questions mq
  where mq.embedding is not null
    and (filter_subject_id is null or mq.subject_id = filter_subject_id)
    and 1 - (mq.embedding <=> query_embedding) >= match_threshold
  order by mq.embedding <=> query_embedding
  limit match_count;
$$;

-- 8. Row-Level Security (RLS)
alter table public.universities enable row level security;
alter table public.branches enable row level security;
alter table public.academic_schemes enable row level security;
alter table public.semesters enable row level security;
alter table public.subjects enable row level security;
alter table public.chapters enable row level security;
alter table public.question_papers enable row level security;
alter table public.master_questions enable row level security;
alter table public.question_variations enable row level security;
alter table public.answers enable row level security;
alter table public.background_jobs enable row level security;
alter table public.student_profiles enable row level security;
alter table public.student_bookmarks enable row level security;
alter table public.student_progress enable row level security;
alter table public.student_notes enable row level security;
alter table public.student_history enable row level security;
alter table public.student_downloads enable row level security;

-- Helper function for admin check
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1 from public.student_profiles
    where user_id = auth.uid() and role = 'admin'
  );
$$;

-- Public Read Policies
create policy "Public read universities" on public.universities for select using (true);
create policy "Public read branches" on public.branches for select using (true);
create policy "Public read schemes" on public.academic_schemes for select using (true);
create policy "Public read semesters" on public.semesters for select using (true);
create policy "Public read subjects" on public.subjects for select using (true);
create policy "Public read chapters" on public.chapters for select using (true);
create policy "Public read papers" on public.question_papers for select using (true);
create policy "Public read master questions" on public.master_questions for select using (true);
create policy "Public read variations" on public.question_variations for select using (true);
create policy "Public read published answers" on public.answers
  for select using (status = 'Published' or public.is_admin());

-- Admin Write Policies
create policy "Admins manage universities" on public.universities for all using (public.is_admin());
create policy "Admins manage branches" on public.branches for all using (public.is_admin());
create policy "Admins manage schemes" on public.academic_schemes for all using (public.is_admin());
create policy "Admins manage semesters" on public.semesters for all using (public.is_admin());
create policy "Admins manage subjects" on public.subjects for all using (public.is_admin());
create policy "Admins manage chapters" on public.chapters for all using (public.is_admin());
create policy "Admins manage papers" on public.question_papers for all using (public.is_admin());
create policy "Admins manage master questions" on public.master_questions for all using (public.is_admin());
create policy "Admins manage variations" on public.question_variations for all using (public.is_admin());
create policy "Admins manage answers" on public.answers for all using (public.is_admin());
create policy "Admins manage jobs" on public.background_jobs for all using (public.is_admin());

-- Student-Owned Policies
create policy "Students manage own profile" on public.student_profiles
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Students manage own bookmarks" on public.student_bookmarks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Students manage own progress" on public.student_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Students manage own notes" on public.student_notes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Students manage own history" on public.student_history
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Students manage own downloads" on public.student_downloads
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 9. Supabase Storage Bucket for PYQ PDFs
insert into storage.buckets (id, name, public)
values ('question-papers', 'question-papers', false)
on conflict (id) do nothing;
