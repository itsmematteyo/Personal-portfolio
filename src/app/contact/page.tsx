import type { Metadata } from "next";
import { ArrowUpRight, Facebook, Github, Linkedin, Mail } from "lucide-react";
import { SITE } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: `Contact — ${SITE.name}`,
  description: `Get in touch with ${SITE.name} for internships, collaborations, or projects.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-14 pb-8 sm:px-6 sm:pt-16">
      <div className="mb-10 border-b border-[var(--border)] pb-8">
        <span className="font-mono-label text-xs font-medium tracking-wider text-[var(--accent)]">
          CONTACT
        </span>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          Say hello
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          I&apos;m actively open to software engineering internships, campus collaborations, and feedback on my projects.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_1.35fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
              <Mail className="h-4 w-4" />
              <span className="font-mono-label uppercase tracking-wider">Direct Email</span>
            </div>
            <p className="mt-2 text-base font-medium text-[var(--ink)]">{SITE.email}</p>
            <div className="mt-4">
              <CopyEmailButton email={SITE.email} />
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <p className="font-mono-label text-xs font-medium tracking-wider text-[var(--muted)] uppercase">
              Elsewhere
            </p>
            <div className="mt-3 space-y-2">
              <a
                href={SITE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] transition-colors hover:border-[var(--accent)]/60"
              >
                <span className="flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-[var(--muted)]" />
                  GitHub
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--muted)]" />
              </a>
              <a
                href={SITE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] transition-colors hover:border-[var(--accent)]/60"
              >
                <span className="flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-[var(--muted)]" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--muted)]" />
              </a>
              <a
                href={SITE.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] transition-colors hover:border-[var(--accent)]/60"
              >
                <span className="flex items-center gap-2.5">
                  <Facebook className="h-4 w-4 text-[var(--muted)]" />
                  Facebook
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--muted)]" />
              </a>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
