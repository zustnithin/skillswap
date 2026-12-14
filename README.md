# SkillSwap

**Learn skills by teaching skills.**

SkillSwap is a skill-exchange platform: list a skill you can teach and a skill
you want to learn, get matched with complementary people, schedule a swap
session, chat, and review each other.

> Status: initial monorepo scaffold — design system, landing page, and API
> skeleton. Auth, matching, swaps, chat, and admin land in follow-up commits.

## Tech stack

- **Web:** Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, Lucide icons
- **API:** NestJS, TypeScript, PostgreSQL, Prisma, Redis, Socket.IO
- **Infra:** Docker Compose for Postgres + Redis, GitHub Actions CI

## Quick start

```bash
docker compose up -d        # PostgreSQL + Redis
cp .env.example .env        # adjust values if needed
npm install
npm run dev                 # web on :3000, api on :4000
```

Demo accounts (seed data, added later): `demo@skillswap.app` / `demo1234`,
`admin@skillswap.app` / `admin1234`.

## Project structure

```text
apps/web   Next.js frontend (dark glass UI)
apps/api   NestJS backend (REST + Socket.IO)
docs/      Architecture, API, and deployment notes
tests/     Matching-engine and API-contract tests
```
