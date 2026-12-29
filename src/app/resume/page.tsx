import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { RESUME } from "@/data/resume";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: `${RESUME.displayName} — Resume`,
  description: `ATS-friendly printable resume for ${RESUME.displayName}, ${RESUME.role}.`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-slate-100 py-8 dark:bg-slate-950 sm:py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Toolbar */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <PrintButton />
        </div>

        {/* Printable ATS-friendly sheet */}
        <article className="print-sheet mx-auto rounded-2xl border border-slate-200 bg-white p-8 text-slate-900 shadow-lg sm:p-11">
          <header className="border-b-2 border-slate-900 pb-5">
            <h1 className="text-3xl font-bold tracking-tight text-slate-950">
              {RESUME.name}
            </h1>
            <p className="mt-1 text-base font-semibold text-sky-700">
              {RESUME.role} | {RESUME.tagline}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600">
              <span>{RESUME.location}</span>
              <span>|</span>
              <a href={RESUME.phoneHref} className="hover:underline">
                {RESUME.phone}
              </a>
              <span>|</span>
              <a href={RESUME.emailHref} className="hover:underline">
                {RESUME.email}
              </a>
            </div>
            <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600">
              <a
                href={RESUME.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {RESUME.linkedinDisplay}
              </a>
              <span>|</span>
              <a
                href={RESUME.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {RESUME.githubDisplay}
              </a>
            </div>
          </header>

          {/* Professional Summary */}
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-widest text-slate-900">
              Professional Summary
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
              {RESUME.summary}
            </p>
          </section>

          {/* Technical Skills */}
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-widest text-slate-900">
              Technical Skills
            </h2>
            <div className="mt-2.5 space-y-1.5 text-sm text-slate-700">
              <p>
                <span className="font-semibold text-slate-950">Databases:</span> SQL
                (querying, filtering, joins, aggregations, subqueries, window functions)
              </p>
              <p>
                <span className="font-semibold text-slate-950">Data Visualization:</span>{" "}
                Power BI (dashboards, reports, DAX, data modeling)
              </p>
              <p>
                <span className="font-semibold text-slate-950">Spreadsheets:</span>{" "}
                Microsoft Excel (VLOOKUP, pivot tables, charts, conditional formatting),
                Google Sheets
              </p>
              <p>
                <span className="font-semibold text-slate-950">Programming:</span> Python
                (Pandas, NumPy: data manipulation, basic data analysis)
              </p>
              <p>
                <span className="font-semibold text-slate-950">Tools:</span> VS Code, GitHub
              </p>
            </div>
          </section>

          {/* Projects */}
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-widest text-slate-900">
              Projects
            </h2>
            <div className="mt-3 space-y-4">
              {RESUME.projects.map((project) => (
                <div key={project.id}>
                  <h3 className="text-sm font-bold text-slate-950">
                    {project.title}{" "}
                    <span className="font-medium text-slate-600">| {project.subtitle}</span>
                  </h3>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-slate-700">
                    {project.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-widest text-slate-900">
              Education
            </h2>
            <div className="mt-3 space-y-3">
              {RESUME.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-col justify-between gap-0.5 text-sm sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="font-bold text-slate-950">
                      {edu.degree}{" "}
                      <span className="font-medium text-slate-600">| {edu.period}</span>
                    </p>
                    <p className="text-slate-700">
                      {edu.institution}, {edu.location}
                    </p>
                  </div>
                  <p className="shrink-0 font-semibold text-slate-800">
                    {edu.scoreLabel}: {edu.score}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-widest text-slate-900">
              Certifications
            </h2>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              {RESUME.certifications.map((cert) => (
                <li key={cert.id}>
                  <span className="inline-flex flex-wrap items-center gap-2">
                    <span className="font-medium text-slate-900">{cert.title}</span>
                    {cert.url ? (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:underline"
                      >
                        View certificate
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
