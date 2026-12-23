import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { NOTES, SITE } from "@/data/portfolio";

export function generateStaticParams() {
  return NOTES.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = NOTES.find((n) => n.slug === slug);
  if (!note) return { title: `Note — ${SITE.name}` };
  return {
    title: `${note.title} — ${SITE.name}`,
    description: note.excerpt,
  };
}

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = NOTES.find((n) => n.slug === slug);
  if (!note) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 pt-14 pb-8 sm:px-6 sm:pt-16">
      <Link
        href="/notes"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to notes
      </Link>

      <header className="mt-8 border-b border-[var(--border)] pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
          <span className="font-mono-label">{note.date}</span>
          <span>·</span>
          <span className="font-mono-label">{note.readTime}</span>
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          {note.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
          {note.excerpt}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono-label rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
        {note.content.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
