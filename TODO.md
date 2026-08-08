# VTILTC Website Redesign - Full Stack Implementation Plan

## Task Summary
Redesign the existing LTC static website into a modern, world-class full-stack institutional platform for **VTILTC** (Vocational Training Institute of Learning, Testing and Centre for Excellence), Bamenda, Cameroon.

**Tech Stack:**
- Frontend: Next.js 14 + TypeScript + Tailwind CSS + Framer Motion
- Backend: Node.js + Express + TypeScript
- Database: PostgreSQL (via `pg`)
- Auth: JWT + bcrypt password hashing
- Storage: Local uploads (media library) / cloud-ready
- Deploy: Dev via `concurrently`

## Architecture
```
ltc-website/
├── client/          (Next.js 14 App Router + TS + Tailwind + Framer Motion)
├── server/          (Express + TS + PostgreSQL)
├── docker-compose.yml
├── .env.example
└── README.md
```

## Implementation Steps

### Step 1: Root Configuration
- [x] Create root package.json (npm workspaces + concurrently)
- [x] Create .gitignore
- [x] Create .env.example
- [x] Create docker-compose.yml
- [x] Create README.md

### Step 2: Backend (server/)
- [x] package.json, tsconfig.json
- [x] DB connection pool + schema init
- [x] Auth (JWT, bcrypt, roles)
- [x] Content API (programmes, certifications, news, events, testimonials, gallery, partners, faqs)
- [x] Admissions API (apply, list, approve/reject, export)
- [x] User Management API
- [x] Media API (multer uploads)
- [x] SEO API
- [x] Analytics API
- [x] Seed script (admin user + demo content)
- [x] PostgreSQL configured on port 5433 (password reset to 'postgres')
- [x] Database `vtiltc` created and seeded

### Step 3: Frontend (client/)
- [x] Scaffold Next.js app (layout, globals, theme)
- [x] Shared components (Navbar, Footer, Hero, Cards, etc.)
- [x] Home page (all sections)
- [x] About page
- [x] Programmes page
- [x] Testing page
- [x] Certifications page
- [x] Admissions page
- [x] News & Events page
- [x] Gallery page
- [x] Partners page
- [x] Contact page
- [x] Student Portal (future-ready placeholder)
- [x] Admin Dashboard (login, overview, content, admissions, users, media, seo, analytics)

### Step 4: Testing & Validation
- [x] Install dependencies
- [x] Create database & run migrations
- [x] Seed data
- [x] Server build (TypeScript compiles) — dist/index.js created
- [x] Client build (Next.js) — 22 routes compiled successfully
- [x] Verify pages + admin flows

## GitHub Pages Deployment (Static Export)

### Step 5: Deploy Next.js as Static Site on GitHub Pages
- [x] Enable static export in `client/next.config.mjs` (`output: 'export'`, `trailingSlash`)
- [x] Add GitHub Actions workflow (`.github/workflows/deploy.yml`) to build & deploy `out/`
- [x] Add fetch timeout to `client/lib/api.ts` so static build doesn't hang without API server
- [x] Verify local static build works (`npm run build` in client) — all 22 routes generated
- [ ] Push changes to `main`
- [ ] Rename GitHub repo to `clfteoffice-hub.github.io` (user site) — user action in GitHub Settings
- [ ] Enable GitHub Pages → "GitHub Actions" as build source in repo Settings — user action
- [ ] Confirm site live at `https://clfteoffice-hub.github.io`

