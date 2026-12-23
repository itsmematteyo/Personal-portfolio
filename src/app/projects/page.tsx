import type { Metadata } from "next";
import { ProjectsClient } from "@/components/ProjectsClient";
import { SITE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Projects — ${SITE.name}`,
  description: "Selected personal, academic, and hackathon software projects.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-14 pb-8 sm:px-6 sm:pt-16">
      <div className="mb-10 border-b border-[var(--border)] pb-8">
        <span className="font-mono-label text-xs font-medium tracking-wider text-[var(--accent)]">
          PROJECTS
        </span>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          Things I&apos;ve built &amp; shipped
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          A collection of coursework builds, hackathon prototypes, and personal tools. Every preview image is a clean placeholder ready to be swapped in{" "}
          <code className="font-mono-label rounded bg-[var(--surface-subtle)] px-1.5 py-0.5 text-xs">
            public/images/projects/
          </code>
          .
        </p>
      </div>

      <ProjectsClient />
    </div>
  );
}
