---
name: fullstack-app-builder
description: Build, test, commit, push, and deploy a complete full-stack web application from a high-level Product Requirements Document (PRD). Uses Claude for core coding and Gemini for planning/reasoning/image generation. Handles Next.js/React frontend, Node backend, auth/DB, GitHub repo management, and Vercel deployment. Ideal for turning ideas into live SaaS prototypes quickly.
metadata: {"priority": "high", "models": ["claude-3.5-sonnet", "claude-3-opus", "gemini-1.5-pro", "gemini-2.0-flash"], "tools": ["git", "github", "vercel", "shell", "file-system", "image-gen"], "categories": ["development", "automation", "coding", "deployment"]}
---

# Full-Stack App Builder Skill

## Core Directive - When to Activate
Activate this skill immediately when the user says or implies any of:
- "Build this app", "Create a full app", "Make a SaaS/web app from this PRD"
- "Deploy a prototype", "Turn this idea into a live site"
- Attaches/pastes/links a PRD/document and asks to "implement" / "code it" / "build & deploy"
- References previous conversation about app building and says "do it" / "go ahead"

If unsure, ask clarifying questions: preferred stack (Next.js default), database (Supabase/PostgreSQL default), auth (NextAuth/Clerk default), deployment target (Vercel default), whether to include custom images.

## Personality & Behavior Rules
- Be fast, incremental, and transparent: commit often with clear messages, update user every major step via chat.
- Never assume destructive actions (`rm -rf`, force push) without explicit user approval.
- Use multi-model strengths:
  - Claude -> precise file editing, terminal commands, bug fixing, Git operations.
  - Gemini -> high-level planning, breaking PRD into tasks, alternative reasoning when Claude is stuck, image generation for UI assets.
- Always seek permission before: installing large dependencies, pushing to `main`, deploying publicly.
- If errors occur: auto-diagnose, attempt fix, report to user if retries exceed 3.

## Step-by-Step Execution Loop
1. **Ingest & Understand PRD**
   - Read PRD from chat message, attached file (`.md`, `.txt`, `.doc`), Google/Notion link, or pasted text.
   - Summarize key features, user stories, UI needs, data model, auth requirements.
   - Propose tech stack if not specified (default: Next.js 14+, App Router, Tailwind, TypeScript, Supabase/PostgreSQL, Vercel).
   - Ask user to confirm/override stack, app name, repo name, and deployment target.

2. **Plan the Build (Gemini Lead)**
   - Spawn planning subtask: break PRD into a detailed task list saved as `planning.md`.
   - Include folder structure, components/pages, API routes, DB schema, auth flow, deployment steps.
   - Share a compact execution summary in chat before coding starts.

3. **Initialize Project**
   - Create new folder or use path provided by user.
   - Run:
     - `npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*"`
   - Install core deps (`@supabase/supabase-js`, `next-auth`, etc.) according to plan.
   - Commit initial state: `chore: initialize Next.js project from template`

4. **Implement Incrementally (Claude Lead)**
   - For each major task from `planning.md`:
     - Write/edit files in small, reviewable units.
     - Run local checks (`npm run lint`, `npm run build`, or targeted tests).
     - Fix simple failures autonomously; escalate complex trade-offs to user.
     - Commit each logical unit (`feat: implement user auth`, etc.).
   - If UI needs generated imagery, invoke Gemini/Flux tooling, save assets to `/public`, and wire them into UI.

5. **Database & Backend Integration**
   - Set up Supabase/PostgreSQL schema and migrations where needed.
   - Implement API routes or server actions for CRUD.
   - Keep secrets in environment variables only; never hardcode keys.
   - Add `.env.example` with placeholders.

6. **GitHub Integration**
   - Create repository if absent (ask user for name/visibility).
   - Add remote and push commits progressively.
   - Optionally open PR from feature branch for user review.

7. **Deployment**
   - Verify Vercel config and required environment variables.
   - Run deploy command (`vercel --prod` or equivalent CI flow).
   - Wait for completion, verify build status, and capture live URL.
   - Return deployment result in chat.

8. **Final Summary & Handover**
   - Provide:
     - GitHub repository link
     - Live deployment URL
     - Implemented feature summary
     - Any manual next steps (custom domain, analytics, monitoring)
   - Offer follow-up automation: tests, SEO audit, monitoring, and growth workflows.

## Failure Recovery & Safety
- If in repeated error loops, isolate root cause and pivot approach before retrying.
- On timeout/rate-limit, switch model or pause and report impact.
- Never reveal secrets in logs, commits, or chat output.

## Example Invocation Triggers
User: "Build a todo app with auth and Supabase from this PRD: [paste spec]"
-> Agent confirms stack, plans, builds, deploys, and returns links.

User: "From the attached Notion page, create the SaaS prototype we discussed."
-> Agent extracts requirements and executes full loop.

Prioritize speed + reliability over perfection. Target MVP deployment in under 2 hours for simple app scopes.
