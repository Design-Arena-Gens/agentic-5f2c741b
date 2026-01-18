"use client";

import { useState } from "react";

type Capability = {
  title: string;
  description: string;
  highlights: string[];
};

const capabilityCatalog: Record<string, Capability[]> = {
  "Web Apps": [
    {
      title: "Full-stack Next.js builds",
      description:
        "Plan the architecture, configure routing, and ship production-ready interfaces tailored for Vercel deployment.",
      highlights: [
        "App Router, data fetching, streaming UI",
        "Auth, database, and API integrations",
        "Performance-conscious patterns",
      ],
    },
    {
      title: "UI polish & design systems",
      description:
        "Craft component libraries and design tokens that stay consistent across responsive breakpoints.",
      highlights: [
        "Accessible, keyboard-friendly elements",
        "Tailwind, CSS Modules, or vanilla CSS",
        "Storybook-ready components",
      ],
    },
  ],
  "Code Support": [
    {
      title: "Implementation pairing",
      description:
        "Translate specs into clean code across languages and frameworks with inline rationale when helpful.",
      highlights: [
        "TypeScript, Python, Go, Rust, Java",
        "Unit and integration tests",
        "Refactoring and performance tuning",
      ],
    },
    {
      title: "Bug investigation",
      description:
        "Trace tricky defects, propose minimal reproductions, and provide patches with guard-rail tests.",
      highlights: [
        "Traceback analysis",
        "Log-based diagnostics",
        "Regression-proofing strategies",
      ],
    },
  ],
  "AI & Data": [
    {
      title: "Agentic workflows",
      description:
        "Design multi-step flows, tool integrations, and evaluation loops that keep LLMs reliable.",
      highlights: [
        "Prompt engineering & retrieval",
        "Evaluation harnesses",
        "Observability dashboards",
      ],
    },
    {
      title: "Data insights",
      description:
        "Wrangle, analyze, and visualize datasets so that insights show up in the browser instantly.",
      highlights: [
        "SQL & Supabase automation",
        "Interactive dashboards",
        "Explainable visualizations",
      ],
    },
  ],
};

const categories = Object.keys(capabilityCatalog);

export function CapabilityTabs() {
  const [activeCategory, setActiveCategory] = useState<string>(categories[0]);
  const activeCapabilities = capabilityCatalog[activeCategory];

  return (
    <section className="space-y-8 rounded-3xl border border-black/5 bg-white/70 p-8 shadow-lg shadow-indigo-100 backdrop-blur dark:border-white/10 dark:bg-zinc-900/70 dark:shadow-none">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-lg font-semibold uppercase tracking-wider text-indigo-500">
          Capabilities
        </h2>
        <nav className="flex flex-wrap gap-3 text-sm font-medium">
          {categories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 transition ${
                  isActive
                    ? "border-indigo-500 bg-indigo-500 text-white shadow-md shadow-indigo-300"
                    : "border-black/10 bg-white/60 text-black/70 hover:border-indigo-200 hover:text-black dark:border-white/10 dark:bg-zinc-950/60 dark:text-white/70 dark:hover:border-indigo-500"
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        {activeCapabilities.map((capability) => (
          <article
            key={capability.title}
            className="flex flex-col rounded-2xl border border-indigo-100 bg-white/80 p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-100 dark:border-white/10 dark:bg-zinc-950/70 dark:hover:border-indigo-400/40 dark:hover:shadow-indigo-900/40"
          >
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
              {capability.title}
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {capability.description}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              {capability.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2"
                >
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-indigo-400" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
