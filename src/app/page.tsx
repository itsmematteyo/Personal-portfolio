import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Code2,
  Facebook,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Trophy,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  NOTES,
  PROJECTS,
  SITE,
  SKILL_GROUPS,
  TIMELINE,
} from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div className="hero-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-4xl px-5 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-20">
          <div className="flex flex-col-reverse items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
                </span>
                {SITE.availability}
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
                Hi, I&apos;m {SITE.name}.
              </h1>
              <p className="font-serif-display mt-2 text-2xl text-[var(--accent)] italic sm:text-3xl">
                {SITE.heroHeadline}
              </p>

              <p className="mt-5 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {SITE.bio}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[var(--muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" />
                  {SITE.degree}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                  {SITE.location}
                </span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-4 py-2.5 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
                >
                  Explore projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about#resume"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]/60"
                >
                  <FileText className="h-4 w-4" />
                  Resume
                </Link>
                <div className="flex items-center gap-1 pl-1">
                  <a
                    href={SITE.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[var(--muted)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                    aria-label="GitHub"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={SITE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[var(--muted)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={SITE.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[var(--muted)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[var(--muted)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                    aria-label="Email"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <div className="relative h-32 w-32 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-sm sm:h-40 sm:w-40 md:h-44 md:w-44">
                <img
                  src={SITE.avatar}
                  alt={`${SITE.name} portrait placeholder`}
                  className="h-full w-full rounded-[1.15rem] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Student Snapshot Strip */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {SITE.snapshot.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/85 px-4 py-3.5 backdrop-blur-sm"
              >
                <p className="font-mono-label text-[10px] tracking-wider text-[var(--muted)] uppercase">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--ink)]">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-20 px-5 pt-16 sm:px-6">
        {/* 01 Projects */}
        <section id="projects">
          <SectionHeader
            index="01 / WORK"
            title="Selected Projects"
            subtitle="Academic builds, hackathon prototypes, and personal tools."
            href="/projects"
            linkLabel="All projects"
          />
          <div className="grid gap-5 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>

        {/* 02 Education & Experience */}
        <section id="education">
          <SectionHeader
            index="02 / JOURNEY"
            title="Education & Experience"
            subtitle="Coursework, internships, student leadership, and hackathons."
            href="/about"
            linkLabel="Full story"
          />
          <div className="space-y-4">
            {TIMELINE.map((entry) => (
              <div
                key={`${entry.title}-${entry.period}`}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]/40"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-label rounded-md bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent)] uppercase">
                        {entry.type}
                      </span>
                      <h3 className="text-base font-semibold text-[var(--ink)]">
                        {entry.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {entry.organization} · {entry.location}
                    </p>
                  </div>
                  <span className="font-mono-label shrink-0 text-xs text-[var(--muted)]">
                    {entry.period}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {entry.summary}
                </p>

                {entry.tags && entry.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-label rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] text-[var(--muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 03 Skills & Toolbox */}
        <section id="skills">
          <SectionHeader
            index="03 / TOOLBOX"
            title="Skills & Technologies"
            subtitle="The languages, frameworks, and CS fundamentals I work with."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <div className="flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-[var(--accent)]" />
                  <h3 className="text-sm font-semibold text-[var(--ink)]">
                    {group.category}
                  </h3>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono-label rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs text-[var(--ink-secondary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04 Achievements & Certifications */}
        <section id="achievements">
          <SectionHeader
            index="04 / MILESTONES"
            title="Certifications & Achievements"
            subtitle="Honors, completed courses, and hackathon highlights."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.title}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]/40"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    {item.kind === "Hackathon" || item.kind === "Award" ? (
                      <Trophy className="h-4 w-4" />
                    ) : (
                      <Award className="h-4 w-4" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--ink)]">{item.title}</h3>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">
                      {item.issuer} · {item.date}
                    </p>
                  </div>
                </div>
                {item.verifyUrl && (
                  <a
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                    aria-label={`Verify ${item.title}`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 05 Recent Notes */}
        <section id="notes">
          <SectionHeader
            index="05 / WRITING"
            title="Learning Notes"
            subtitle="Short reflections from classes, side projects, and figuring things out."
            href="/notes"
            linkLabel="All notes"
          />
          <div className="divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            {NOTES.map((note) => (
              <Link
                key={note.slug}
                href={`/notes/${note.slug}`}
                className="group flex flex-col justify-between gap-2 p-5 transition-colors hover:bg-[var(--surface-subtle)]/60 sm:flex-row sm:items-center"
              >
                <div className="max-w-xl">
                  <h3 className="text-base font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                    {note.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">{note.excerpt}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3 text-xs text-[var(--muted)]">
                  <span className="font-mono-label">{note.date}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Currently */}
        <section>
          <div className="grid gap-3 sm:grid-cols-3">
            {SITE.now.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)]/65 p-5"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
                  {item.label === "Building" ? (
                    <Sparkles className="h-3.5 w-3.5" />
                  ) : item.label === "Learning" ? (
                    <BookOpen className="h-3.5 w-3.5" />
                  ) : (
                    <GraduationCap className="h-3.5 w-3.5" />
                  )}
                  <span className="font-mono-label uppercase tracking-wider">{item.label}</span>
                </div>
                <h3 className="mt-2 text-sm font-semibold text-[var(--ink)]">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-lg">
              <span className="font-mono-label text-xs font-medium tracking-wider text-[var(--accent)]">
                LET&apos;S CONNECT
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
                Open to internships, hackathons, and interesting side projects.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                Whether you&apos;re a recruiter, a fellow student looking to collaborate, or just want to chat about tech, feel free to say hello.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] px-4 py-2.5 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                Send a message
                <ArrowRight className="h-4 w-4" />
              </Link>
              <CopyEmailButton email={SITE.email} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
