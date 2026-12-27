# PrepUp Production Deployment Guide

PrepUp uses a **Vercel (Next.js App Router + APIs) + Supabase (PostgreSQL, `pgvector`, Auth, Storage) + Python FastAPI Worker (`PyMuPDF` + `PaddleOCR`)** architecture.

## 1. Supabase Database & Storage Setup

1. Create a Supabase project and open the SQL Editor.
2. Run [`supabase/migrations/0001_prepup_schema.sql`](supabase/migrations/0001_prepup_schema.sql) to create:
   - Academic taxonomy, question papers, master questions (`vector(1536)` + HNSW index), answers, and `background_jobs`
   - Student tables (`student_profiles`, `student_bookmarks`, `student_progress`, `student_notes`, `student_history`, `student_downloads`)
   - `match_master_questions` cosine-similarity RPC
   - Row-Level Security (RLS) policies and the private `question-papers` Storage bucket
3. Run [`supabase/seed.sql`](supabase/seed.sql) to seed RGPV branches, subjects, chapters, and sample master questions.
4. Promote your admin account by setting `role = 'admin'` in `public.student_profiles`.

## 2. Environment Variables (Vercel)

Copy [`.env.example`](.env.example) and configure these variables in Vercel Project Settings:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `GEMINI_API_KEY` (used by `@google/genai` with `gemini-helium` and `gemini-embedding-001`)
- `PREPUP_WORKER_URL` (public HTTPS URL of the deployed Python extraction service)
- `PREPUP_WORKER_SECRET` (shared secret header checked by both Next.js admin routes and the Python worker)

## 3. Python PDF Extraction Worker

Deploy [`worker/`](worker/README.md) to Railway, Render, Fly.io, or Cloud Run:

```bash
cd worker
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8001
```

## 4. Verification Checklist Before Launch

```bash
npx tsc --noEmit
npm run lint
npm test
npm run build
```

After deploying, verify `GET /api/health` returns `ok: true` with all four integration flags (`supabaseConfigured`, `supabaseServiceConfigured`, `geminiConfigured`, `workerConfigured`) marked `true`.
