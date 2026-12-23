import type { Metadata } from "next";
import { NotesClient } from "@/components/NotesClient";
import { SITE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Notes — ${SITE.name}`,
  description: "Learning notes, project retrospectives, and student reflections.",
};

export default function NotesPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-14 pb-8 sm:px-6 sm:pt-16">
      <div className="mb-10 border-b border-[var(--border)] pb-8">
        <span className="font-mono-label text-xs font-medium tracking-wider text-[var(--accent)]">
          NOTES &amp; WRITE-UPS
        </span>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          Learning in public
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          Short, honest notes from classes, coding experiments, and building student software.
        </p>
      </div>

      <NotesClient />
    </div>
  );
}
