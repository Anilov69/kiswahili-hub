# Kiswahili Hub — UCE (336) New Curriculum Revision Platform

A mobile-first, production-grade web application built for **Senior 3 and Senior 4 students in Uganda** preparing for **Uganda Certificate of Education (UCE) Kiswahili (Subject Code: 336)** under the **NCDC / UNEB New Lower Secondary Curriculum (Competency-Based Curriculum / NLSC)**.

---

## Key Features

- **Persistent Light & Dark Mode:** One-tap Sun/Moon header toggle persisted in `localStorage` (defaulting to system preference with zero white flash on load).
- **Signature Global `[EN]` Bracket Toggle:** Persistent header switch (`[EN] ON / OFF`) that renders subtle inline `[English]` translations when ON, and hides them cleanly when OFF so learners can self-test in pure Kiswahili.
- **Four Core Student Modules:**
  1. **Masomo** *(Structured Lessons)*: Topic & S3/S4 filtered lessons with key takeaways, annotated examples, and practice check-ins.
  2. **Benki ya Maswali** *(Question Bank & CBC Scenarios)*: Real-life *Shughuli Jumuishi* (Activities of Integration) with a collapsible **Ona Mwongozo wa Majibu [View Marking Guide & Sample Approach]** drawer and quick-drill quizzes.
  3. **Karatasi za Zamani** *(Past Papers & Assessments)*: Filterable archive of UNEB 336/1 & 336/2 papers, mocks, PDF links, and **Vidokezo vya Mtahini [Examiner Tips]**.
  4. **Nyenzo za Ziada** *(Extra Revision Materials)*: High-yield reference cards for *Methali* [Proverbs], *Nahau* [Idioms], *Msamiati* [Vocabulary], and exam checklists.
- **Zero-Login Student Progress:** Bookmarks and "Completed / Mastered" tracking saved locally in the browser (`localStorage`).
- **Dedicated `/admin` Content Studio:** Instant email + password sign-up and sign-in (zero OTP, zero email verification delay in testing mode) with full CRUD across all four modules and `[square bracket]` live hints.
- **Minimal Seed Policy:** Ships with 1 clean UCE sample entry per module (4 sample items total) so admins can add live content directly via `/admin`.

---

## Curriculum Mapping

See [CURRICULUM_MAP.md](./CURRICULUM_MAP.md) for the complete NCDC / UNEB UCE Kiswahili (336) curriculum-to-feature map, RACE scoring rubric alignment, and learner pain-point analysis.

---

## Architecture & Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide Icons
- **Persistence:**
  - **Zero-Config Local Mode (Default):** Works immediately out of the box using `localStorage` for instant admin sign-up, login, and content publishing.
  - **Optional Cloud Mode (Supabase):** Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` and run [`supabase/schema.sql`](./supabase/schema.sql) in your Supabase SQL Editor. To keep instant sign-up without email verification during testing, disable **Confirm email** under *Supabase Dashboard → Authentication → Providers → Email*.

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

---

## 1-Click Netlify Deployment

`netlify.toml` and `public/_redirects` are pre-configured for SPA routing (`/* /index.html 200`) so `/admin` and all student routes work seamlessly on refresh without 404 errors.

1. Push this repository to GitHub (or connect `kiswahili-hub` in Netlify).
2. In Netlify: **Add new site → Import an existing project → GitHub → `kiswahili-hub`**.
3. Build command: `npm run build` | Publish directory: `dist` (auto-detected from `netlify.toml`).
4. *(Optional)* Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under **Site configuration → Environment variables**.
5. Click **Deploy site**.
