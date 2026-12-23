"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Full-Stack",
  "AI / ML",
  "Academic",
  "Tools",
];

export function ProjectsClient() {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat = selected === "All" || project.category === selected;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tech.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [selected, query]);

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selected === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelected(category)}
                className={`rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name or tech..."
            className="h-9 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] pr-3 pl-9 text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-12 text-center">
          <p className="text-sm text-[var(--muted)]">
            No projects match that filter. Try clearing the search or choosing another category.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} showHighlights />
          ))}
        </div>
      )}
    </div>
  );
}
