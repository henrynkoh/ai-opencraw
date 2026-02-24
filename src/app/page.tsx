"use client";

import { useEffect, useState } from "react";

const navSections = [
  { id: "overview", label: "Overview" },
  { id: "workflow", label: "Execution Workflow" },
  { id: "video-messages", label: "Essential Video Messages" },
  { id: "docs-pack", label: "Docs / Manual / Tutorial" },
  { id: "ads-pack", label: "Marketing Channels" },
  { id: "skill-install", label: "Skill Installation" },
];

const executionLoop = [
  "Ingest PRD from chat, file, or link; summarize and confirm stack.",
  "Break requirements into planned subtasks with multi-model planning.",
  "Scaffold Next.js project and install required dependencies.",
  "Implement features incrementally with testing and auto-fixes.",
  "Integrate backend, authentication, and database with secure env handling.",
  "Commit progressively, push to GitHub, and deploy to Vercel.",
  "Return live URL, repository link, and implementation summary.",
];

const coreMessages = [
  {
    category: "Dependency Management",
    keyStatement:
      "Automated dependency checks and safe upgrades every 12 hours via scheduled jobs.",
  },
  {
    category: "Cloud Cost Monitoring",
    keyStatement:
      "Detects API spend spikes in real time and alerts through Discord/WhatsApp.",
  },
  {
    category: "App Security Monitoring",
    keyStatement:
      "Continuously checks uptime and scans for issues such as XSS and SQL injection risk.",
  },
  {
    category: "SEO Performance Checking",
    keyStatement:
      "Runs recurring audits for indexing, sitemap, and meta quality to improve ranking readiness.",
  },
  {
    category: "Full-Stack App Building",
    keyStatement:
      "A single PRD triggers end-to-end build + deploy automation using Claude Code + Gemini.",
  },
  {
    category: "Cold Email Automation",
    keyStatement:
      "Analyzes GitHub trends, identifies prospects, and drafts outreach messages on a daily schedule.",
  },
  {
    category: "Remote Claude Code Access",
    keyStatement:
      "Supports chat-driven remote actions: push code, review PRs, and fix bugs while mobile.",
  },
  {
    category: "Overall Core Takeaway",
    keyStatement:
      "OpenClaw on a Mac Mini removes much of repetitive dev work so builders focus on strategy.",
  },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState(navSections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.2, 0.45, 0.7],
      },
    );

    navSections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#04050d] text-slate-100">
      <div className="pointer-events-none absolute -top-20 left-1/3 h-80 w-80 rounded-full bg-fuchsia-500/30 blur-3xl" />
      <div className="pointer-events-none absolute top-56 right-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 left-0 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />

      <main className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-8 md:px-8 md:py-12">
        <aside className="sticky top-4 hidden h-[calc(100vh-2rem)] w-72 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0a1024]/80 p-4 backdrop-blur lg:block">
          <p className="mb-3 text-xs tracking-[0.2em] text-cyan-200 uppercase">
            Jump Navigation
          </p>
          <nav className="h-[calc(100%-1.5rem)] overflow-y-auto pr-1">
            <ul className="space-y-2">
              {navSections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className={`block rounded-lg border px-3 py-2 text-sm transition ${
                      activeSection === section.id
                        ? "border-cyan-300/50 bg-cyan-300/15 text-cyan-50"
                        : "border-white/10 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="flex w-full flex-col gap-6">
          <section
            id="overview"
            className="rounded-3xl border border-white/15 bg-gradient-to-br from-indigo-500/20 via-slate-900/85 to-cyan-500/10 p-7 shadow-[0_0_70px_rgba(70,135,255,0.25)] md:p-10"
          >
            <p className="mb-3 inline-flex rounded-full border border-cyan-200/40 bg-cyan-200/10 px-3 py-1 text-xs tracking-[0.18em] text-cyan-100 uppercase">
              OpenClaw Full-Stack Builder
            </p>
            <h1 className="text-4xl leading-tight font-semibold md:text-5xl">
              Modern AI workflow landing page for GitHub front view
            </h1>
            <p className="mt-4 max-w-4xl text-slate-200/90">
              This first page is redesigned as a colorful, interactive landing
              experience so all core content is visible in one place, with
              left-side section navigation for quick scrolling.
            </p>
            <div className="mt-6 grid gap-3 text-sm md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                <p className="text-slate-300">Default stack</p>
                <p className="mt-1 font-medium text-slate-100">
                  Next.js + TypeScript + Tailwind + Supabase + Vercel
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                <p className="text-slate-300">Core coding engine</p>
                <p className="mt-1 font-medium text-slate-100">Claude Code</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                <p className="text-slate-300">Planning and support</p>
                <p className="mt-1 font-medium text-slate-100">Gemini</p>
              </div>
            </div>
          </section>

          <section
            id="workflow"
            className="rounded-2xl border border-white/10 bg-[#0c1228]/90 p-7"
          >
            <h2 className="text-2xl font-semibold">Execution workflow</h2>
            <ol className="mt-4 grid gap-3">
              {executionLoop.map((step, idx) => (
                <li
                  key={step}
                  className="group flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
                >
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cyan-300/50 bg-cyan-300/20 text-xs font-semibold text-cyan-50">
                    {idx + 1}
                  </span>
                  <span className="text-slate-200/90">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section
            id="video-messages"
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a1024]/95"
          >
            <div className="border-b border-white/10 px-6 py-5">
              <h2 className="text-2xl font-semibold">
                Essential video messages
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Real-world automation outcomes demonstrated on a Mac Mini.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-white/5 text-slate-200">
                  <tr>
                    <th className="px-6 py-3 font-medium">Category</th>
                    <th className="px-6 py-3 font-medium">Key statement</th>
                  </tr>
                </thead>
                <tbody>
                  {coreMessages.map((item) => (
                    <tr key={item.category} className="border-t border-white/10">
                      <td className="px-6 py-4 font-medium text-cyan-100">
                        {item.category}
                      </td>
                      <td className="px-6 py-4 text-slate-200/95">
                        {item.keyStatement}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section
            id="docs-pack"
            className="rounded-2xl border border-white/10 bg-[#0f1025]/90 p-7"
          >
            <h2 className="text-2xl font-semibold">Documentation pack</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {[
                {
                  title: "README",
                  path: "README.md",
                  desc: "Project overview, setup, and skill usage.",
                },
                {
                  title: "Quickstart",
                  path: "docs/QUICKSTART.md",
                  desc: "Fast setup in under 10 minutes.",
                },
                {
                  title: "Manual",
                  path: "docs/MANUAL.md",
                  desc: "Detailed operator workflow and safety rules.",
                },
                {
                  title: "Tutorial",
                  path: "docs/TUTORIAL.md",
                  desc: "Step-by-step PRD to deployment walkthrough.",
                },
              ].map((doc) => (
                <article
                  key={doc.path}
                  className="rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 p-4"
                >
                  <p className="text-xs tracking-[0.15em] text-slate-400 uppercase">
                    {doc.title}
                  </p>
                  <p className="mt-1 font-mono text-sm text-cyan-100">{doc.path}</p>
                  <p className="mt-2 text-sm text-slate-300">{doc.desc}</p>
                </article>
              ))}
            </div>
          </section>

          <section
            id="ads-pack"
            className="rounded-2xl border border-white/10 bg-[#12102a]/90 p-7"
          >
            <h2 className="text-2xl font-semibold">Marketing channels</h2>
            <p className="mt-2 text-slate-300">
              Ad and promo templates are prepared in{" "}
              <span className="font-mono text-cyan-100">docs/MARKETING-ADS.md</span>.
            </p>
            <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2 md:grid-cols-3">
              {[
                "Facebook",
                "Instagram",
                "Threads",
                "Blogger",
                "Naver Blog",
                "Tistory",
                "WordPress",
                "Newsletter",
                "Email",
              ].map((channel) => (
                <div
                  key={channel}
                  className="rounded-lg border border-fuchsia-300/25 bg-fuchsia-300/10 px-3 py-2 text-fuchsia-50"
                >
                  {channel}
                </div>
              ))}
            </div>
          </section>

          <section
            id="skill-install"
            className="rounded-2xl border border-emerald-300/25 bg-emerald-300/10 p-7"
          >
            <h2 className="text-2xl font-semibold text-emerald-50">
              Skill installation path
            </h2>
            <p className="mt-3 text-emerald-100/95">
              <span className="font-mono">skills/fullstack-app-builder/SKILL.md</span>
            </p>
            <p className="mt-2 text-sm text-emerald-100/85">
              Copy to{" "}
              <span className="font-mono">
                ~/.openclaw/skills/fullstack-app-builder/SKILL.md
              </span>{" "}
              and restart OpenClaw.
            </p>
          </section>
        </div>
      </main>

      <a
        href="https://github.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-5 bottom-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#101935]/90 px-4 py-2 text-sm font-medium text-cyan-100 shadow-lg shadow-cyan-500/20 backdrop-blur transition hover:-translate-y-0.5 hover:bg-cyan-400/20 hover:text-white"
      >
        <span className="inline-flex h-2 w-2 rounded-full bg-emerald-300" />
        Open GitHub
      </a>
    </div>
  );
}
