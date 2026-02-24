# Manual

This manual explains how to operate the OpenClaw Full-Stack Builder workflow from PRD intake to deployment.

## Purpose

The system is designed to turn a high-level product requirements document (PRD) into a production-deployed full-stack app with minimal manual coding.

## Core Workflow

1. PRD ingestion (chat, file, link, pasted text)
2. Requirement extraction and stack confirmation
3. Multi-model planning (Claude + Gemini)
4. Project initialization
5. Incremental implementation and testing
6. Git commits and GitHub push
7. Vercel deployment
8. Final report with live URL + repo URL

## Operator Responsibilities

- Provide a clear PRD and business constraints.
- Confirm stack choices when asked.
- Approve actions that affect production/public systems.
- Provide credentials for GitHub/Vercel/Supabase as needed.

## Recommended Defaults

- UI: Next.js App Router + TypeScript + Tailwind CSS
- Data: Supabase/PostgreSQL
- Auth: NextAuth or Clerk
- Deploy: Vercel

## Safety Rules

- Never hardcode API keys in source files.
- Use `.env` for local secrets and `.env.example` for templates.
- Avoid destructive actions without explicit approval (force push, data deletion).
- Keep commits incremental and descriptive.

## Suggested Commit Pattern

- `chore: initialize project`
- `feat: add auth flow`
- `feat: implement core dashboard`
- `feat: add API routes and validation`
- `fix: resolve build-time type errors`
- `docs: add deployment and usage notes`

## Deployment Checklist

- Environment variables set in Vercel
- Build succeeds locally (`npm run build`)
- Lint passes (`npm run lint`)
- Health check route works
- Main user journey tested end-to-end

## Failure Recovery

- Retry transient failures up to 3 times.
- If blocked, switch strategy/model and summarize issue + options.
- Roll back only the latest known-bad change; avoid broad reverts.

## Output Contract

Final response should include:

- What was built (feature summary)
- GitHub repository link
- Live deployment URL
- Remaining tasks or optional enhancements
