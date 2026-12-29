"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Filter,
  Layers,
  LayoutDashboard,
  TrendingUp,
  Users,
} from "lucide-react";
import { RESUME } from "@/data/resume";

const PAGE_ICONS = {
  executive: LayoutDashboard,
  sales: TrendingUp,
  customer: Users,
};

export function SuperstorePreview() {
  const [activeId, setActiveId] = useState<(typeof RESUME.superstorePages)[number]["id"]>(
    "executive"
  );

  const activePage =
    RESUME.superstorePages.find((p) => p.id === activeId) ?? RESUME.superstorePages[0];

  return (
    <section
      id="dashboard"
      className="border-b border-slate-200/70 py-20 dark:border-slate-800/70 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-700 dark:text-sky-300">
              <BarChart3 className="h-3.5 w-3.5" />
              Featured Power BI Architecture
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Superstore Sales Dashboard
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Interactive walkthrough of the 3-page Power BI report design covering Executive
              Overview, Sales &amp; Profitability, and Customer Analytics.
            </p>
          </div>

          <p className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            Structural report preview · No placeholder figures fabricated
          </p>
        </motion.div>

        <div className="surface-card mt-10 overflow-hidden p-2 sm:p-3">
          {/* Mock Power BI Chrome */}
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-100/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/90 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                superstore-sales-report.pbix
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {RESUME.superstorePages.map((page) => {
                const Icon = PAGE_ICONS[page.id];
                const isSelected = page.id === activeId;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => setActiveId(page.id)}
                    className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      isSelected
                        ? "text-white dark:text-slate-950"
                        : "text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="pbix-tab-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        className="absolute inset-0 z-0 rounded-lg bg-slate-900 dark:bg-sky-400"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">{page.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Report Canvas */}
          <div className="p-4 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-slate-800 md:flex-row md:items-center">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      {activePage.pageNumber} · Power BI Report Page
                    </p>
                    <h3 className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
                      {activePage.label}
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                      {activePage.purpose}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <Filter className="h-3.5 w-3.5" />
                      Slicers:
                    </span>
                    {activePage.slicers.map((slicer) => (
                      <span
                        key={slicer}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                      >
                        {slicer}
                      </span>
                    ))}
                  </div>
                </div>

                {/* KPI card slots */}
                <div
                  className={`grid gap-3 sm:grid-cols-2 ${
                    activePage.kpis.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
                  }`}
                >
                  {activePage.kpis.map((kpi) => (
                    <div
                      key={kpi.title}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/70"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-900 dark:text-white">
                          {kpi.title}
                        </span>
                        <span className="rounded-md bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-700 dark:text-sky-300">
                          {kpi.visualType}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        {kpi.focus}
                      </p>
                      <div className="mt-3 flex h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                        <span className="w-2/3 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 opacity-75" />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Visual layout blocks */}
                <div className="grid gap-4 lg:grid-cols-3">
                  {activePage.visuals.map((visual, index) => (
                    <div
                      key={visual.title}
                      className={`rounded-xl border border-slate-200/80 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-950/60 ${
                        index === 0 ? "lg:col-span-2" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                          <Layers className="h-4 w-4 text-sky-500" />
                          {visual.title}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {visual.layout}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {visual.description}
                      </p>

                      {/* Minimal schematic visual cue */}
                      <div
                        aria-hidden="true"
                        className="mt-4 flex h-24 items-end gap-2 rounded-lg border border-dashed border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50"
                      >
                        {index === 0 && (
                          <>
                            <span className="h-[38%] flex-1 rounded-t bg-sky-500/35 dark:bg-sky-500/30" />
                            <span className="h-[62%] flex-1 rounded-t bg-sky-500/50 dark:bg-sky-500/45" />
                            <span className="h-[48%] flex-1 rounded-t bg-emerald-500/40 dark:bg-emerald-500/35" />
                            <span className="h-[80%] flex-1 rounded-t bg-sky-500/65 dark:bg-sky-400/60" />
                            <span className="h-[58%] flex-1 rounded-t bg-emerald-500/55 dark:bg-emerald-400/50" />
                            <span className="h-[92%] flex-1 rounded-t bg-gradient-to-t from-sky-500/70 to-emerald-400/80" />
                            <span className="h-[72%] flex-1 rounded-t bg-sky-500/55 dark:bg-sky-400/45" />
                          </>
                        )}
                        {index === 1 && (
                          <div className="flex h-full w-full flex-col justify-center gap-2.5">
                            <div className="flex items-center gap-2">
                              <span className="h-2.5 w-[82%] rounded-full bg-sky-500/55" />
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="h-2.5 w-[64%] rounded-full bg-emerald-500/55" />
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="h-2.5 w-[48%] rounded-full bg-amber-500/55" />
                            </div>
                          </div>
                        )}
                        {index === 2 && (
                          <div className="grid h-full w-full grid-cols-3 gap-2">
                            <span className="rounded bg-slate-200/80 dark:bg-slate-800" />
                            <span className="rounded bg-sky-500/20" />
                            <span className="rounded bg-emerald-500/20" />
                            <span className="rounded bg-slate-200/60 dark:bg-slate-800/80" />
                            <span className="rounded bg-slate-200/80 dark:bg-slate-800" />
                            <span className="rounded bg-sky-500/15" />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
