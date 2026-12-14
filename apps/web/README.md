# SkillSwap Web

Next.js App Router frontend for SkillSwap: teach one skill, learn another.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. If the API at `NEXT_PUBLIC_API_URL`
(default `http://localhost:4000/api/v1`) is offline, the UI falls back to
rich demo data so every core flow still works locally.

Demo seed credentials (demo only, never use in production):

- `demo@skillswap.app` / `demo1234`
- `admin@skillswap.app` / `admin1234`

## Routes

`/` landing, `/login`, `/register`, `/dashboard`, `/explore`, `/matches`,
`/profile`, `/profile/[username]`, `/swaps`, `/chat`, `/notifications`,
`/admin`, `/architecture`.

See `/architecture` in-app for the system overview and API contract.
