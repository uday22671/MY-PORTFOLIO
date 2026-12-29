"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Code2,
  Copy,
  Database,
  FileSpreadsheet,
  PieChart,
  Terminal,
  Wrench,
} from "lucide-react";
import { RESUME, type SkillGroup } from "@/data/resume";

const ACCENT_STYLES: Record<SkillGroup["accent"], string> = {
  sky: "text-sky-600 bg-sky-500/10 border-sky-500/20 dark:text-sky-400",
  emerald: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20 dark:text-emerald-400",
  amber: "text-amber-600 bg-amber-500/10 border-amber-500/20 dark:text-amber-400",
  violet: "text-violet-600 bg-violet-500/10 border-violet-500/20 dark:text-violet-400",
  slate: "text-slate-700 bg-slate-500/10 border-slate-500/20 dark:text-slate-300",
};

function getSkillIcon(id: string) {
  switch (id) {
    case "databases":
      return Database;
    case "visualization":
      return PieChart;
    case "spreadsheets":
      return FileSpreadsheet;
    case "programming":
      return Terminal;
    default:
      return Wrench;
  }
}

export function Skills() {
  const [activeSqlId, setActiveSqlId] = useState<(typeof RESUME.sqlSnippets)[number]["id"]>(
    "joins"
  );
  const [copied, setCopied] = useState(false);

  const activeSql =
    RESUME.sqlSnippets.find((s) => s.id === activeSqlId) ?? RESUME.sqlSnippets[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeSql.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="skills"
      className="border-b border-slate-200/70 py-20 dark:border-slate-800/70 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Technical Skills
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Core analytics toolkit spanning relational querying, BI dashboard modeling,
            spreadsheet analysis, and Python data manipulation.
          </p>
        </motion.div>

        {/* Bento skill cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {RESUME.skillGroups.map((group, idx) => {
            const Icon = getSkillIcon(group.id);
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`surface-card p-6 ${
                  group.id === "spreadsheets" ? "lg:col-span-2" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${ACCENT_STYLES[group.accent]}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                      {group.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <div
                  className={`mt-5 grid gap-2.5 ${
                    group.id === "spreadsheets" ? "sm:grid-cols-2" : ""
                  }`}
                >
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-xl border border-slate-200/75 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/70"
                    >
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.name}
                      </p>
                      {item.detail && (
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {item.detail}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive SQL Query Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="surface-card mt-8 overflow-hidden"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 bg-slate-100/70 px-5 py-4 dark:border-slate-800 dark:bg-slate-900/90 lg:flex-row lg:items-center">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-400">
                <Code2 className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                  SQL Query Patterns
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Illustrative queries highlighting listed SQL capabilities
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {RESUME.sqlSnippets.map((snippet) => {
                const isActive = snippet.id === activeSqlId;
                return (
                  <button
                    key={snippet.id}
                    type="button"
                    onClick={() => {
                      setActiveSqlId(snippet.id);
                      setCopied(false);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      isActive
                        ? "bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950"
                        : "text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    {snippet.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-slate-950 p-5 text-slate-100 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                  {activeSql.topic}
                </span>
                <p className="mt-1 text-xs text-slate-400">{activeSql.description}</p>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-500/60 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy SQL
                  </>
                )}
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.pre
                key={activeSql.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/90 p-4 font-mono text-xs leading-6 text-sky-100 sm:text-[13px]"
              >
                <code>{activeSql.code}</code>
              </motion.pre>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
