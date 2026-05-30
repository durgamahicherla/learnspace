# LearnSpace — Student Dashboard

A futuristic learning dashboard built with Next.js 14, Supabase, Tailwind CSS, and Framer Motion.

## 🚀 Quick Start

```bash
npm install
cp .env.example .env.local    # fill in your Supabase credentials
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

---

## 🏗 Architecture

### Server / Client Component Split

| Component | Type | Why |
|-----------|------|-----|
| `app/dashboard/page.tsx` | Server Component | Fetches Supabase data at request time |
| `CoursesList` (inside page.tsx) | async Server Component | Data fetching with error handling |
| `BentoGrid` | Client Component | Needs Framer Motion `animate` |
| `Sidebar` | Client Component | Interactive state (active nav, collapse) |
| `CourseCard` | Client Component | Framer Motion hover + progress animation |
| `HeroTile`, `ActivityTile`, `StatsTile` | Client Components | Animation variants |

### Data Flow
```
Supabase PostgreSQL
       ↓
CoursesList (Server Component, RSC fetch)
       ↓ props
CourseCard (Client Component, animates)
```

### Suspense Strategy
- `app/dashboard/loading.tsx` — Next.js route-level skeleton (pulsing animation)
- `<Suspense fallback={<CoursesLoadingFallback />}>` — wraps only the async `CoursesList` so hero/stats render immediately

---

## ⚡ Animation Design

- **Staggered entrance**: `staggerContainer` variant with `staggerChildren: 0.07s` delays each Bento tile
- **Card hover**: `spring` physics `{ stiffness: 300, damping: 20 }` — natural scale-up
- **Progress bars**: animate from `scaleX: 0` to actual value using `custom` variant props
- **Sidebar nav**: Framer Motion `layoutId="nav-highlight"` creates shared layout animation between nav items
- **Zero layout shifts**: all animations use `transform` (scale, translateY) and `opacity` only — no width/height changes

---

## 🗄 Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run `supabase-seed.sql`
3. Copy your project URL and keys from **Settings → API**
4. Paste into `.env.local`

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| `> 1024px` | Full Bento grid + expanded sidebar |
| `768–1024px` | Sidebar collapses to icon-only mode |
| `< 768px` | Single column, sidebar becomes bottom nav |

---

## 🛠 Tech Stack

- **Next.js 14** — App Router, Server Components, Suspense
- **Supabase** — PostgreSQL + Row Level Security
- **Tailwind CSS** — Utility styling + CSS variables
- **Framer Motion** — Spring animations, layoutId, stagger
- **Lucide React** — Dynamic icon rendering from DB field
