# VTILTC Platform

**Vocational Training Institute of Learning, Testing and Centre for Excellence (VTILTC)** — a modern, full-stack institutional website and admin platform.

## Tech Stack
- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion
- **Backend:** Node.js, Express, TypeScript
- **Database:** PostgreSQL (`pg`)
- **Auth:** JWT + bcrypt (role-based: super_admin, admin, editor, staff)

## Project Structure
```
ltc-website/
├── client/          # Next.js frontend (public site + admin dashboard)
├── server/          # Express REST API
├── docker-compose.yml
├── .env.example
└── README.md
```

## Getting Started

### 1. Prerequisites
- Node.js 20+ (tested on v24)
- PostgreSQL 16+ running on `localhost:5432`

### 2. Setup Database
Option A — Use Docker:
```bash
docker compose up -d
```

Option B — Use your local PostgreSQL:
```sql
CREATE DATABASE vtiltc;
```
(Connection settings are read from environment variables — see `.env.example`.)

### 3. Configure Environment
```bash
# From the project root
copy .env.example .env
```
Then edit `.env` with your PostgreSQL credentials and a strong `JWT_SECRET`.

### 4. Install & Seed
```bash
npm install
npm run seed
```
The seed script creates tables, an admin user, and demo content.
Default admin login: `admin@vtiltc.org` / `Admin@123`

### 5. Run the Development Servers
```bash
npm run dev
```
- Frontend: http://localhost:3000
- API: http://localhost:5000/api
- Admin Dashboard: http://localhost:3000/admin

## Scripts
| Command | Description |
| --- | --- |
| `npm run dev` | Run client + server concurrently |
| `npm run dev:server` | Run API only |
| `npm run dev:client` | Run Next.js only |
| `npm run build` | Build server + client |
| `npm run seed` | Reset schema & seed demo data |

## Environment Variables
| Variable | Description |
| --- | --- |
| `PGHOST` / `PGPORT` / `PGUSER` / `PGPASSWORD` / `PGDATABASE` | PostgreSQL connection |
| `DATABASE_URL` | Alternative full connection string |
| `PORT` | API port (default 5000) |
| `JWT_SECRET` | JWT signing secret (keep private) |
| `JWT_EXPIRES_IN` | Token lifetime (default 7d) |
| `NEXT_PUBLIC_API_URL` | API base URL used by the browser |

## API Overview
- `POST /api/auth/login` — staff/admin login (JWT)
- `GET  /api/auth/me` — current user
- `GET  /api/public/*` — public content (programmes, news, events, testimonials, gallery, partners, faqs, certifications)
- `GET/POST/PUT/DELETE /api/content/*` — content management (admin/editor)
- `POST /api/admissions` — public application submission
- `GET/PATCH /api/admissions` — manage applications (admin)
- `GET/POST/PUT/DELETE /api/users` — user management (super_admin)
- `GET/POST/DELETE /api/media` — media library
- `GET/PUT /api/seo` — SEO settings
- `GET /api/analytics/*` — dashboard statistics

