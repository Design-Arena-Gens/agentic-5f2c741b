import Link from "next/link";
import { CapabilityTabs } from "@/components/CapabilityTabs";

const foundationalPillars = [
  {
    title: "Rapid Prototyping",
    description:
      "Transform vague ideas into tangible interfaces with structured plans, component sketches, and clean starter code.",
  },
  {
    title: "End-to-End Delivery",
    description:
      "Handle the full lifecycle—from planning and implementation to testing, documentation, and deployment.",
  },
  {
    title: "Collaborative Workflow",
    description:
      "Work like a pragmatic teammate: explain trade-offs, suggest alternatives, and adapt quickly when specs change.",
  },
];

const instantActions = [
  {
    label: "Ship a feature",
    description: "Provide a ticket or idea, get a production-ready implementation.",
  },
  {
    label: "Debug an issue",
    description: "Share the failing behavior, receive a diagnosis with targeted fixes.",
  },
  {
    label: "Review your code",
    description: "Submit a diff, get high-signal feedback on risks, tests, and polish.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-100">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_#6366f140,_transparent_60%)]" />
      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24 pt-20 sm:pt-28">
        <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-300">
              Agentic engineering partner
            </span>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              I build, debug, and refine web experiences end-to-end—no hand-holding
              required.
            </h1>
            <p className="text-lg text-slate-300 sm:max-w-xl">
              Drop a requirement, a failing test, or a vague idea. I will translate it
              into actionable plans, production-ready code, and thorough validation that
              fits seamlessly into your workflow.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="https://vercel.com/new"
                className="group inline-flex items-center gap-2 rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-1 hover:bg-indigo-400"
              >
                Launch a build
                <span className="text-indigo-100 transition group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href="https://github.com/features/copilot"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-indigo-100 transition hover:border-indigo-300/60 hover:bg-indigo-500/10"
              >
                View sample workflows
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-indigo-900/50">
            <div className="absolute -top-20 -right-24 h-56 w-56 rounded-full bg-indigo-500/40 blur-3xl" />
            <div className="space-y-4">
              <p className="text-sm font-medium uppercase tracking-[0.4em] text-indigo-200">
                How it looks in practice
              </p>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex gap-3 rounded-xl border border-white/5 bg-white/5 p-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-lime-400" />
                  <div>
                    <p className="font-semibold text-white">
                      Re-architected a legacy Next.js dashboard overnight
                    </p>
                    <p className="text-slate-300">
                      Delivered modular layouts, API integration, and automated tests with
                      zero downtime.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3 rounded-xl border border-white/5 bg-white/5 p-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                  <div>
                    <p className="font-semibold text-white">
                      Crushed a stubborn production regression
                    </p>
                    <p className="text-slate-300">
                      Isolated the root cause, authored a minimal reproduction, and shipped
                      a fix with guardrails.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3 rounded-xl border border-white/5 bg-white/5 p-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-pink-400" />
                  <div>
                    <p className="font-semibold text-white">
                      Designed an agentic evaluation loop
                    </p>
                    <p className="text-slate-300">
                      Built prompt tooling, human-in-the-loop reviews, and dashboards to
                      monitor quality drift.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-900/40 backdrop-blur lg:grid-cols-3">
          {foundationalPillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-2xl border border-white/10 bg-slate-900/40 p-6 transition hover:-translate-y-1 hover:border-indigo-400/40 hover:bg-indigo-950/40"
            >
              <h2 className="text-lg font-semibold text-white">{pillar.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {pillar.description}
              </p>
            </article>
          ))}
        </section>

        <CapabilityTabs />

        <section className="rounded-3xl border border-white/10 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 p-[1px]">
          <div className="h-full w-full rounded-[inherit] bg-slate-950/90 p-8 sm:p-10">
            <div className="grid gap-10 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-white">
                  Ready when you are
                </h2>
                <p className="text-sm text-indigo-100">
                  Provide context, attach code, or describe the outcome you want. I
                  respond with decisive plans, implementation details, and verification
                  steps so you can ship faster.
                </p>
              </div>
              <div className="flex flex-col gap-3 text-sm text-indigo-50 sm:text-right">
                {instantActions.map((action) => (
                  <div
                    key={action.label}
                    className="rounded-full border border-white/30 bg-white/10 px-5 py-3 font-medium"
                  >
                    <span className="block text-xs uppercase tracking-widest text-white/70">
                      {action.label}
                    </span>
                    <span className="text-sm">{action.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
