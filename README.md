# ApplyTrack

A full-stack job application tracker with resume-to-job-description match
scoring. Built by [Aditya Kaushik](https://github.com/Aditya229k) as a
flagship portfolio project for software engineer roles.

## Why

Job hunting across LinkedIn, Naukri, Foundit and company portals gets messy
fast: deadlines slip, follow-ups are forgotten, and it is hard to know
whether a resume actually matches a job description. ApplyTrack keeps every
application in one pipeline and scores a resume against a pasted job
description, showing matched and missing skills before applying.

## Features (v0.1)

- Application pipeline: Saved → Applied → Screening → Interview → Offer / Rejected
- Create, update status, delete, search and filter applications
- Dashboard stats: total applications, active pipeline, interviews, response rate
- Follow-up dates per application, with a "follow-ups due" count so no application goes stale
- Resume match analyzer: paste a job description + resume text and get a
  match score with matched/missing skills
- REST API with input validation and unit tests
- CI on GitHub Actions (tests + client build)
- Deploy-ready as one service: the API serves the built client in production
  (`render.yaml` blueprint included), so the live demo is a single URL

## Tech stack

| Layer | Tech |
|---|---|
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Data | In-memory store in v0.1; PostgreSQL planned (see roadmap) |
| Tests | Node built-in test runner |
| CI | GitHub Actions |

## Run locally

```bash
npm install
npm run dev:server   # API on http://localhost:4000
npm run dev:client   # UI on http://localhost:5173
npm test             # server unit tests
npm run build        # production client build
npm start            # production: API + built client on $PORT (default 4000)
```

## Deploy (live demo)

One free Render web service runs everything — no separate frontend host:

1. Render dashboard → **New → Blueprint** → connect this repository
   (`render.yaml` sets the build/start commands and health check).
2. Deploy, then add the resulting `https://applytrack-….onrender.com` URL
   here as the live demo link.

Note: data is still in-memory, so applications reset when the service
restarts. PostgreSQL persistence is the next roadmap step.

## API

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/applications?search=&status=` | List, search, filter |
| POST | `/api/applications` | Create application |
| PATCH | `/api/applications/:id` | Update fields/status |
| DELETE | `/api/applications/:id` | Delete application |
| GET | `/api/stats` | Dashboard statistics |
| POST | `/api/match` | `{ jobDescription, resume }` → score, matched, missing |

## Roadmap

- [ ] PostgreSQL + Prisma persistence
- [ ] Authentication (email/password, JWT)
- [ ] Kanban drag-and-drop board
- [x] Follow-up dates with due count (reminders/notifications still planned)
- [ ] Resume PDF upload and parsing
- [x] Deploy-ready: single-service build + Render blueprint (`render.yaml`)
- [ ] Live demo link + screenshots in this README (after first deploy)

See [docs/ROADMAP.md](docs/ROADMAP.md) for the week-by-week build plan.

## License

MIT
