# ApplyTrack — build roadmap

One meaningful commit per day. Each item below is sized for one sitting
(45–90 minutes) and becomes a GitHub issue.

## Week 1 — foundation (done in v0.1 unless ticked later)
- [x] Repo scaffold: React client, Express API, CI, README
- [x] Applications CRUD + search/filter + stats
- [x] Resume match scoring with unit tests
- [x] Deploy-ready (Day 3): API serves built client, `render.yaml` blueprint, production `npm start`
- [ ] First deploy on Render, add live demo link and screenshots
- [ ] PostgreSQL schema design doc

## Week 2 — persistence and auth
- [ ] Prisma + PostgreSQL, replace in-memory store
- [ ] Register/login with hashed passwords and JWT
- [ ] Per-user applications, protected routes
- [ ] API integration tests

## Week 3 — product polish
- [ ] Kanban board with drag-and-drop status changes
- [x] Follow-up dates + due count in stats (Day 2)
- [ ] Follow-up reminders/notifications
- [ ] Charts: applications per week, funnel conversion
- [ ] Empty states, loading states, error toasts

## Week 4 — resume intelligence
- [ ] Resume PDF upload + text extraction
- [ ] Skill dictionary expansion + weighted scoring
- [ ] "Improve my match" suggestions per missing skill
- [ ] Save match reports per application

## Week 5 — ship and showcase
- [ ] Docker Compose for local full-stack run
- [ ] Production deploy + custom domain
- [ ] README screenshots, architecture diagram, demo GIF
- [ ] Write a build-in-public post (LinkedIn + @code_kaze)
