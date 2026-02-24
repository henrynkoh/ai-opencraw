# Tutorial

This tutorial walks through a complete run: PRD -> implementation -> deployment.

## Scenario

Goal: Build a lightweight SaaS app with auth, dashboard, and CRUD data from a single PRD prompt.

## Step 1: Prepare Your PRD

Include:

- Product summary
- Target users
- Core features
- Data entities
- Required integrations
- Success criteria

Example PRD snippet:

```text
Build a task management app for small teams.
Must include email login, project boards, task comments, and basic analytics.
Use Supabase for DB and Vercel for deployment.
```

## Step 2: Install and Start This Project

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Step 3: Install Skill into OpenClaw

Copy:

- `skills/fullstack-app-builder/SKILL.md`

To:

- `~/.openclaw/skills/fullstack-app-builder/SKILL.md`

Restart/reload OpenClaw.

## Step 4: Run the Build Command

In chat:

```text
Build a full-stack app from this PRD:
<paste PRD>
```

Optional constraints:

```text
Use Next.js + Supabase + NextAuth + Vercel.
Keep MVP scope and finish in one deployment pass.
```

## Step 5: Confirm Generated Plan

Review whether the generated plan includes:

- Pages and routes
- Auth flow
- DB schema
- API/server actions
- Deployment steps

Ask for adjustments before coding starts.

## Step 6: Monitor Build Progress

Expect incremental progress updates and commit messages per feature block.

Typical sequence:

1. Initialize project
2. Add auth
3. Add data model and backend
4. Build UI pages
5. Run lint/build fixes
6. Push and deploy

## Step 7: Validate Final Output

You should receive:

- live URL
- repository link
- feature summary
- known follow-up tasks

## Step 8: Post-MVP Enhancements

Ask for:

- automated tests
- SEO pass
- uptime/security monitors
- performance tuning
- conversion analytics
