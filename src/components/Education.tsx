"use client";

import { motion } from "framer-motion";
import {
  Award,
  Calendar,
  ExternalLink,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { RESUME } from "@/data/resume";

export function Education() {
  return (
    <section
      id="education"
      className="border-b border-slate-200/70 py-20 dark:border-slate-800/70 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Education Timeline */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Academic Background
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                Education
              </h2>
            </motion.div>

            <div className="relative mt-8 space-y-5 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
              {RESUME.education.map((item, idx) => (
                <motion.div
                  key={item.degree}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="relative pl-14"
                >
                  <span className="absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/25 bg-white text-sky-600 shadow-sm dark:bg-slate-900 dark:text-sky-400">
                    <GraduationCap className="h-5 w-5" />
                  </span>

                  <div className="surface-card p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                          {item.degree}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                          {item.institution}
                        </p>
                      </div>

                      <span className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        {item.scoreLabel}: {item.score}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                    </div>

                    {"highlights" in item && item.highlights && (
                      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                        {item.highlights}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Credentials
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                Certifications
              </h2>
            </motion.div>

            <div className="mt-8 space-y-4">
              {RESUME.certifications.map((cert, idx) => {
                const hasUrl = Boolean(cert.url && cert.url.trim().length > 0);
                return (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="surface-card flex flex-col justify-between gap-4 p-5"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <Award className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-slate-950 dark:text-white">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {cert.focus}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-200/80 pt-3 dark:border-slate-800">
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {cert.issuer}
                      </span>

                      {hasUrl ? (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 transition hover:text-sky-500 dark:text-sky-400"
                        >
                          View certificate
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span
                          title="Add the certificate URL in src/data/resume.ts to activate this link"
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                        >
                          Link ready to attach
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
