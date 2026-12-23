import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
}

export function SectionHeader({
  index,
  title,
  subtitle,
  href,
  linkLabel = "View all",
}: SectionHeaderProps) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-end">
      <div>
        <span className="font-mono-label text-xs font-medium tracking-wider text-[var(--accent)]">
          {index}
        </span>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-sm text-[var(--muted)]">{subtitle}</p>
        )}
      </div>

      {href && (
        <Link
          href={href}
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
