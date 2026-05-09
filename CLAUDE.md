@AGENTS.md
# Doctor Blog Platform — Claude Code Guide

## Project Overview

A full-stack doctor blog platform consisting of three separate applications:

- **Frontend** (`/frontend`) — Public-facing blog site: Next.js 15 + Tailwind CSS
- **Backend** (`/backend`) — REST API server: Node.js + Express.js + PostgreSQL
- **Admin Panel** (`/admin`) — Dashboard for content management: Vite + React + Tailwind CSS

---

## Repository Structure

```
/
├── frontend/          # Next.js public site
├── backend/           # Express.js API
├── admin/             # Vite admin dashboard
├── docs/              # Architecture decisions, API specs
└── CLAUDE.md
```

---

## Commands

### Frontend (Next.js)
```bash
cd frontend
npm run dev          # Start dev server (port 3000)
npm run build        # Production build
npm run lint         # ESLint check
npm run type-check   # TypeScript check
```

### Backend (Express.js)
```bash
cd backend
npm run dev          # Start with nodemon (port 4000)
npm run build        # Compile TypeScript
npm run migrate      # Run DB migrations (Knex or Prisma)
npm run migrate:rollback  # Rollback last migration
npm run seed         # Seed test data
npm run lint         # ESLint check
```

### Admin Panel (Vite)
```bash
cd admin
npm run dev          # Start dev server (port 5173)
npm run build        # Production build
npm run lint         # ESLint check
```

---

## Architecture

### Frontend — Key Features

**YouTube Integration**
- YouTube Data API v3 — auto-fetch new videos from the doctor's channel
- Display videos using the official YouTube IFrame Player API (no third-party libs)
- Background cron job (backend) polls the channel every 30 min for new uploads
- Videos stored in DB to avoid API quota limits; displayed on `/videos` page

**Blog System**
- Blog posts with view counter (incremented on each page visit via API)
- Like system — one like per IP or authenticated user session
- Comment system — submitted comments go to the admin panel for moderation; approved comments become visible
- FAQ section — frequently asked questions, managed via admin panel

**Patient Inquiries**
- Contact/question form: name, phone, message
- Submitted to backend → stored with status `pending`
- Admin reviews, replies, and either approves (makes visible) or rejects
- Approved Q&A pairs displayed in a public section on the site

**Performance**
- Images via `next/image` with blur placeholder
- Static generation (`generateStaticParams`) for blog posts
- Incremental Static Regeneration (ISR) with 60s revalidation for blog list

### Backend — API Design

RESTful JSON API. All routes prefixed with `/api/v1`.

**Auth**
- Admin JWT auth — access token (15min) + refresh token (7d) stored in httpOnly cookie
- Public routes have no auth requirement

**Core Endpoints (summary)**
```
POST   /api/v1/auth/login
POST   /api/v1/auth/refresh
POST   /api/v1/auth/logout

GET    /api/v1/posts           # list (paginated, filterable)
GET    /api/v1/posts/:slug     # single post + increment views
POST   /api/v1/posts/:id/like
GET    /api/v1/posts/:id/comments
POST   /api/v1/posts/:id/comments   # pending by default

GET    /api/v1/videos          # list cached YouTube videos
GET    /api/v1/faqs

POST   /api/v1/inquiries       # patient submits question

# Admin-only (requires JWT)
GET    /api/v1/admin/comments  # pending comments
PATCH  /api/v1/admin/comments/:id  # approve or reject
GET    /api/v1/admin/inquiries
PATCH  /api/v1/admin/inquiries/:id  # reply + approve/reject
POST   /api/v1/admin/posts
PATCH  /api/v1/admin/posts/:id
DELETE /api/v1/admin/posts/:id
GET    /api/v1/admin/stats     # dashboard metrics
```

**YouTube Sync**
- Cron job using `node-cron` — runs every 30 minutes
- Fetches latest videos from YouTube Data API v3 (`playlistItems` endpoint)
- Upserts into `videos` table — never duplicates

**Database**
- PostgreSQL with Prisma ORM
- Connection pooling via Prisma's built-in pool
- All migrations tracked in `backend/prisma/migrations/`

### Admin Panel — Features

**Dashboard**
- Total posts, total views, total likes, total comments (pending/approved)
- Visitor chart (last 30 days) — recharts
- Top posts by views
- Recent activity feed

**Content Management**
- Blog post CRUD with rich text editor (TipTap)
- Image upload with preview
- FAQ management (add/edit/delete Q&A pairs)
- Video library — see synced YouTube videos, toggle visibility

**Moderation**
- Comments queue — approve or reject with one click
- Patient inquiries — read message, write reply text, approve or reject

**Statistics**
- Analytics charts: daily views, likes trends, comment activity
- Inquiry response rate
- All charts built with Recharts


---

## Coding Standards

### TypeScript
- Strict mode enabled in all three apps
- No `any` types — use proper interfaces or `unknown`
- Prefer `type` for unions/primitives, `interface` for objects

### React / Next.js
- Functional components only — no class components
- Server Components by default in Next.js; use `"use client"` only when needed
- Custom hooks for reusable logic — prefix with `use`
- Co-locate component styles, tests, and types in the same folder

### API / Backend
- Always validate request body with Zod before touching the DB
- Return consistent error shape: `{ error: string, code: string }`
- Use Prisma transactions for multi-table writes
- Never expose raw DB errors to the client

### CSS / Tailwind
- Tailwind utility classes only — no custom CSS files unless absolutely necessary
- Mobile-first responsive design

### File Naming
- Components: `PascalCase.tsx`
- Hooks, utils, services: `camelCase.ts`
- API route handlers: `camelCase.ts`
- Constants: `UPPER_SNAKE_CASE`

---

## Environment Variables

### Backend (`backend/.env`)
```env
DATABASE_URL=postgresql://user:pass@localhost:5432/doctorblog
JWT_SECRET=...
JWT_REFRESH_SECRET=...
YOUTUBE_API_KEY=...
YOUTUBE_CHANNEL_ID=...
PORT=4000
NODE_ENV=development

# Email / SMTP — used for admin notifications (e.g. new comment alerts)
# Leave blank to disable email sending (app works without it)
SMTP_HOST=smtp.gmail.com       # SMTP server hostname
SMTP_PORT=587                  # 587 = STARTTLS, 465 = SSL
SMTP_USER=your@gmail.com       # SMTP login (sender address)
SMTP_PASS=your-app-password    # App password (not your main Gmail password)
EMAIL_FROM="Dr. Blog <noreply@example.com>"  # Display name + address in From header
ADMIN_EMAIL=admin@example.com  # Where to send notification emails
```

### Frontend (`frontend/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Admin (`admin/.env`)
```env
VITE_API_URL=http://localhost:4000/api/v1
```

---

## Workflows

### Adding a New Blog Post Field
1. Add the column in `backend/prisma/schema.prisma`
2. Run `npm run migrate` in `/backend`
3. Update the Zod validation schema in `backend/src/schemas/post.schema.ts`
4. Update the Prisma query to include/return the new field
5. Update `frontend/src/types/post.ts`
6. Add the field to the admin editor form
7. Display it on the frontend post page

### Adding a New Admin Panel Page
1. Create the route component in `admin/src/pages/`
2. Register the route in `admin/src/router.tsx`
3. Add the sidebar nav entry in `admin/src/components/Sidebar.tsx`
4. Add required API calls in `admin/src/services/api.ts`
5. Add translations in `admin/src/i18n/uz.ts` and `admin/src/i18n/ru.ts`

### Modifying API Endpoints
1. Plan the changes — new method, path, request/response shape
2. Update or create the Zod schema
3. Write or update the Prisma query
4. Update the Express router
5. Update API documentation in `docs/api.md`
6. Test with the `.http` file in `docs/requests/`

---

## Key Constraints

- NEVER hardcode secrets — always use environment variables
- NEVER store YouTube API key in the frontend — all YouTube calls go through the backend
- Blog comments and patient inquiries are ALWAYS `pending` on creation — admin must approve
- The like system must be idempotent — one like per user/IP, toggle on second click
- All DB writes that touch multiple tables must use Prisma transactions
- Images must be served via `next/image` on the frontend for optimization

---

## External Services

| Service | Purpose | Docs |
|---|---|---|
| YouTube Data API v3 | Fetch channel videos | https://developers.google.com/youtube/v3 |
| Cloudinary (optional) | Image uploads for blog posts | https://cloudinary.com/docs |
| Vercel | Frontend deployment | https://vercel.com/docs |
| Railway / Render | Backend + DB deployment | — |

---

## When Compacting Context

Preserve: list of all modified files, current migration state, pending feature branch name, any failing tests and their error messages.
