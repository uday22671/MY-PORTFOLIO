"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { RESUME } from "@/data/resume";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export function Contact() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  const copyText = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Ignore clipboard unavailability
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Data Analyst Opportunity — Message from ${senderName || "Portfolio Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\n${message}`
    );
    window.location.href = `mailto:${RESUME.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Get in Touch
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Let&apos;s connect
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Looking for a Data Analyst opportunity where I can turn raw data into clear
            dashboards, SQL insights, and actionable reports.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Direct contact cards */}
          <div className="space-y-4 lg:col-span-5">
            <div className="surface-card flex items-center justify-between gap-3 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Email
                  </p>
                  <a
                    href={RESUME.emailHref}
                    className="block truncate text-sm font-semibold text-slate-900 hover:text-sky-600 dark:text-white dark:hover:text-sky-400"
                  >
                    {RESUME.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(RESUME.email, "email")}
                aria-label="Copy email address"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {copiedField === "email" ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="surface-card flex items-center justify-between gap-3 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Phone className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Phone
                  </p>
                  <a
                    href={RESUME.phoneHref}
                    className="block truncate text-sm font-semibold text-slate-900 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
                  >
                    {RESUME.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(RESUME.phone, "phone")}
                aria-label="Copy phone number"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {copiedField === "phone" ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="surface-card flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Location
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {RESUME.location}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={RESUME.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-sky-400/60 hover:text-sky-600 dark:text-slate-100 dark:hover:text-sky-400"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={RESUME.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:text-slate-950 dark:text-slate-100 dark:hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          {/* Client-side email composer (works natively on Vercel with no backend) */}
          <form
            onSubmit={handleSubmit}
            className="surface-card space-y-4 p-6 lg:col-span-7 sm:p-7"
          >
            <div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                Send a message
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Opens your default email client pre-addressed to {RESUME.email}.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Hiring Manager"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, team, or analytics project..."
                className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <Send className="h-4 w-4" />
              Compose Email
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
