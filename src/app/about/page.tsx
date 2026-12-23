import type { Metadata } from "next";
import Link from "next/link";
import { Award, GraduationCap, MapPin, Printer } from "lucide-react";
import { ACHIEVEMENTS, SITE, SKILL_GROUPS, TIMELINE } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: `About — ${SITE.name}`,
  description: `Education, experience, coursework, and resume overview for ${SITE.name}.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-16 px-5 pt-14 pb-8 sm:px-6 sm:pt-16">
      <section className="grid gap-8 border-b border-[var(--border)] pb-12 md:grid-cols-[1fr_200px] md:items-start">
        <div>
          <span className="font-mono-label text-xs font-medium tracking-wider text-[var(--accent)]">
            ABOUT ME
          </span>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
            Student first, builder by habit.
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            {SITE.bio}
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            Outside of classes and coding projects, I enjoy tinkering with 2D game prototypes, helping peers troubleshoot tech issues, and refining small UI details until software feels clean and effortless to use.
          </p>
          <div className="mt-5 flex flex-wrap gap-4 text-xs text-[var(--muted)]">
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" />
              {SITE.university}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
              {SITE.location}
            </span>
          </div>
        </div>

        <div className="w-40 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-1.5 md:w-full">
          <img
            src={SITE.avatar}
            alt={`${SITE.name} portrait placeholder`}
            className="aspect-square w-full rounded-[1.15rem] object-cover"
          />
        </div>
      </section>

      <section>
        <SectionHeader
          index="01 / TIMELINE"
          title="Education, Internships & Leadership"
        />
        <div className="space-y-4">
          {TIMELINE.map((entry) => (
            <div
              key={`${entry.title}-${entry.period}`}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <span className="font-mono-label rounded-md bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent)] uppercase">
                    {entry.type}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-[var(--ink)]">
                    {entry.title}
                  </h3>
                  <p className="text-sm text-[var(--muted)]">
                    {entry.organization} · {entry.location}
                  </p>
                </div>
                <span className="font-mono-label text-xs text-[var(--muted)]">
                  {entry.period}
                </span>
              </div>
              <p className="mt-3 text-sm text-[var(--ink-secondary)]">{entry.summary}</p>
              <ul className="mt-3 space-y-1 text-sm text-[var(--muted)]">
                {entry.details.map((d) => (
                  <li key={d} className="flex gap-2">
                    <span className="text-[var(--accent)]">•</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="resume" className="scroll-mt-24">
        <SectionHeader
          index="02 / RESUME SNAPSHOT"
          title="Quick Summary for Recruiters"
          subtitle="Swap the placeholder PDF path in src/data/portfolio.ts when your resume is ready."
        />
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-semibold text-[var(--ink)]">{SITE.name}</h3>
              <p className="text-sm text-[var(--muted)]">{SITE.degree}</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            >
              <Printer className="h-3.5 w-3.5" />
              Request full PDF
            </Link>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="font-mono-label text-xs font-medium tracking-wider text-[var(--accent)] uppercase">
                Core Skills
              </h4>
              <div className="mt-3 space-y-2.5 text-sm">
                {SKILL_GROUPS.map((g) => (
                  <p key={g.category} className="text-[var(--ink-secondary)]">
                    <span className="font-medium text-[var(--ink)]">{g.category}:</span>{" "}
                    {g.items.join(", ")}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono-label text-xs font-medium tracking-wider text-[var(--accent)] uppercase">
                Seminars &amp; Certifacations
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[var(--ink-secondary)]">
                {ACHIEVEMENTS.slice(0, 5).map((item) => (
                  <li key={item.title} className="flex items-start gap-2">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>
                      {item.title}{" "}
                      <span className="text-xs text-[var(--muted)]">({item.date})</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
