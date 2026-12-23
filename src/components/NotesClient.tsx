"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { NOTES } from "@/data/portfolio";

export function NotesClient() {
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    NOTES.forEach((n) => n.tags.forEach((t) => tags.add(t)));
    return ["All", ...Array.from(tags)];
  }, []);

  const [selectedTag, setSelectedTag] = useState("All");

  const filtered = useMemo(() => {
    if (selectedTag === "All") return NOTES;
    return NOTES.filter((note) => note.tags.includes(selectedTag));
  }, [selectedTag]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {allTags.map((tag) => {
          const active = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        {filtered.map((note) => (
          <Link
            key={note.slug}
            href={`/notes/${note.slug}`}
            className="group block p-6 transition-colors hover:bg-[var(--surface-subtle)]/55"
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <h2 className="text-lg font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                {note.title}
              </h2>
              <span className="font-mono-label shrink-0 text-xs text-[var(--muted)]">
                {note.date} · {note.readTime}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              {note.excerpt}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {note.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-label rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                Read
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
