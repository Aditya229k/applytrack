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
```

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
- [ ] Deploy: client on Vercel, API + database on Render/Railway
- [ ] Screenshots and live demo link in this README

See [docs/ROADMAP.md](docs/ROADMAP.md) for the week-by-week build plan.

## License

MIT
