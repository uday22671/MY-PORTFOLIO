"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Database,
  FileSpreadsheet,
  FileText,
  Mail,
  MapPin,
  PieChart,
  Terminal,
} from "lucide-react";
import { RESUME } from "@/data/resume";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const CORE_PILLARS = [
  {
    name: "SQL",
    detail: "Joins, subqueries & window functions",
    icon: Database,
    color: "text-sky-500 bg-sky-500/10 border-sky-500/20",
  },
  {
    name: "Power BI",
    detail: "DAX, data modeling & 3-page reports",
    icon: PieChart,
    color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    name: "Excel & Sheets",
    detail: "VLOOKUP, pivot tables & formatting",
    icon: FileSpreadsheet,
    color: "text-amber-500 bg-amber-500/10 border-amber-500/20",
  },
  {
    name: "Python",
    detail: "Pandas & NumPy data manipulation",
    icon: Terminal,
    color: "text-violet-500 bg-violet-500/10 border-violet-500/20",
  },
];

export function Hero() {
  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-slate-200/70 pb-20 pt-14 dark:border-slate-800/70 sm:pb-24 sm:pt-20"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-sky-500/15 via-emerald-500/10 to-transparent blur-3xl dark:from-sky-500/20 dark:via-emerald-500/10"
      />
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_75%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {RESUME.availability}
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {RESUME.displayName}
          </h1>

          <p className="mt-3 bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-xl font-semibold tracking-tight text-transparent dark:from-sky-400 dark:to-emerald-400 sm:text-2xl">
            {RESUME.role}{" "}
            <span className="font-normal text-slate-400 dark:text-slate-600">|</span>{" "}
            {RESUME.tagline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
            {RESUME.summary}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-sky-500" />
              {RESUME.location}
            </span>
            <a
              href={RESUME.emailHref}
              className="inline-flex items-center gap-1.5 transition hover:text-slate-900 dark:hover:text-white"
            >
              <Mail className="h-4 w-4 text-emerald-500" />
              {RESUME.email}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              <FileText className="h-4 w-4" />
              View / Print Resume
            </Link>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={RESUME.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500 dark:hover:text-sky-400"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={RESUME.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-slate-400 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Bento profile snapshot */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="surface-card p-5 backdrop-blur-xl sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-slate-800/80">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  Analyst Snapshot
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Verified profile highlights
                </p>
              </div>
              <span className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                HYD · IN
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {RESUME.heroHighlights.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-900/80"
                >
                  <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {stat.sublabel}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2.5">
              {CORE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.name}
                    className="flex items-center gap-3 rounded-xl border border-slate-200/70 bg-white/70 px-3 py-2.5 dark:border-slate-800/80 dark:bg-slate-950/50"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${pillar.color}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {pillar.name}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
