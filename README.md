# PrepUp — Study Smart.  Score Better.

**PrepUp** is a production-ready university exam preparation SaaS platform built around verified previous-year question papers, semantic question grouping, historical paper frequency analytics, and exam-ready answers.

## Implemented Roadmap (Phases 1–7)

- **Phase 1 — Brand Identity & Foundation**: PrepUp SVG lockups, `#111B35` / `#4F46E5` / `#F8FAFC` / `#FFFFFF` design system, `Plus Jakarta Sans` + `Inter` + `JetBrains Mono`, reusable UI primitives, responsive layout shell (`/design-system`).
- **Phase 2 — Public Website Pages**:
  - Homepage (`/`) with 4-step Academic Selector, features, PYQ showcase, frequency preview, benefits, FAQ, and CTA
  - Explore Universities (`/universities`, `/universities/[slug]`, starting with RGPV Bhopal)
  - Academic Selection (`/explore`: University → Branch → Semester → Subject)
  - Subject Dashboard (`/subjects/[subjectSlug]`), Chapter Page (`/subjects/[subjectSlug]/chapters/[chapterSlug]`), Question & Answer Page (`/questions/[questionId]` with inline SVG diagrams, bookmarking, PDF print & Markdown export), and PYQ Papers Archive (`/papers`)
- **Phase 3 — Student Account & Dashboard**: Authentication (`/login`, `/signup`, `/forgot-password`, `/verify-email`), Student Dashboard (`/dashboard`), My Bookmarks, My Notes, Recently Viewed History, Downloaded PDFs, Profile & Settings, and Global Search (`/search`).
- **Phase 4 — Admin Panel**: Admin Overview (`/admin`), 7-Entity Academic CRUD (`/admin/academics`), Question Paper Upload & Extraction (`/admin/papers`), AI Question Grouping & Uncertain Match Verification (`/admin/grouping`), and Answer Publishing Workflow (`/admin/answers`).
- **Phase 5 — AI Intelligence & Analytics**: Question Frequency Analytics (`/analytics` with `Recharts` year distribution, chapter/topic frequency, priority tiers) and AI Study Hub (`/ai-assistant` with natural-language search, related questions, low-coverage gap detection, and chapter revision summaries).
- **Phase 6 — Database & Backend Integration**: Supabase PostgreSQL + `pgvector` + RLS schema (`supabase/migrations/0001_prepup_schema.sql`), Next.js API routes (`/api/health`, `/api/academics`, `/api/papers`, `/api/search/semantic`, `/api/ai/generate-answer`, `/api/jobs`), `@google/genai` (`gemini-helium` & `gemini-embedding-001`), and Python `PyMuPDF` + `PaddleOCR` worker (`worker/`).
- **Phase 7 — Production Hardening**: Multi-axis sorting & filtering, print-ready PDF & Markdown export, App Router `loading`/`error`/`not-found` boundaries, `src/proxy.ts` + HTTP security headers + RBAC, automated unit tests (`npm test`), and Vercel deployment setup (`DEPLOYMENT.md`).

## Local Development & Checks

```bash
npm install
npm run dev
```

Run verification suite:

```bash
npx tsc --noEmit
npm run lint
npm test
npm run build
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for Supabase, Gemini API, Python worker, and Vercel production setup.
