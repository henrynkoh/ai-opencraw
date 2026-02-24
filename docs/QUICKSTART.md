# Quickstart

Get OpenClaw Full-Stack Builder running in under 10 minutes.

## 1) Install Dependencies

```bash
npm install
```

## 2) Launch the App

```bash
npm run dev
```

Open: `http://localhost:3000`

## 3) Validate Production Readiness

```bash
npm run lint
npm run build
```

## 4) Install the Skill in OpenClaw

Copy:

- `skills/fullstack-app-builder/SKILL.md`

To:

- `~/.openclaw/skills/fullstack-app-builder/SKILL.md`

Then restart/reload OpenClaw.

## 5) First Test Prompt

```text
Build a full-stack app from this PRD:
<paste your PRD here>
```

## Recommended Defaults

- Frontend: Next.js + TypeScript + Tailwind
- Backend/API: Next.js route handlers or Node/Express
- Database: Supabase/PostgreSQL
- Auth: NextAuth or Clerk
- Deployment: Vercel

## Troubleshooting

- If `npm run dev` fails, verify Node version is `18.18+`.
- If skill is not detected, confirm folder path and file name are exact.
- If deployment fails, verify required environment variables are set.
