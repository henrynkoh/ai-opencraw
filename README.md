# OpenClaw Full-Stack Builder

A Next.js project that presents and operationalizes the OpenClaw workflow:

- take a high-level PRD,
- orchestrate multi-model AI collaboration (Claude + Gemini),
- build a full-stack app incrementally,
- commit and push to GitHub,
- deploy to Vercel,
- return a live URL and implementation summary.

## What Is Included

- `src/app/page.tsx`: Product UI with execution flow and essential-message table.
- `skills/fullstack-app-builder/SKILL.md`: Ready-to-use skill definition for OpenClaw-compatible systems.
- `docs/QUICKSTART.md`: Fast setup and usage.
- `docs/MANUAL.md`: Full operator manual.
- `docs/TUTORIAL.md`: Step-by-step walkthrough.
- `docs/MARKETING-ADS.md`: Channel-specific ad and promo copy.

## Requirements

- Node.js 18.18+ (recommended: current LTS)
- npm 9+

## Install and Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build and Validate

```bash
npm run lint
npm run build
```

## Skill Placement

The project includes:

- `skills/fullstack-app-builder/SKILL.md`

For OpenClaw usage, copy it to:

- `~/.openclaw/skills/fullstack-app-builder/SKILL.md`

Then reload/restart your OpenClaw runtime.

## Typical Prompt to Use the Skill

```text
Build a full-stack app from this PRD: [paste PRD here]
```

Optional follow-up:

```text
Use Next.js + Supabase + Vercel. Include auth and a dashboard.
```

## Project Purpose

This repository is designed as a launch-ready reference for teams that want to move from idea to deployed product with minimal manual coding.
