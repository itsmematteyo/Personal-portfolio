import Link from "next/link";
import { SITE } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} {SITE.name}. Built with Next.js &amp; Tailwind CSS.
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <Link href="/projects" className="transition-colors hover:text-[var(--ink)]">
            Projects
          </Link>
          <Link href="/notes" className="transition-colors hover:text-[var(--ink)]">
            Notes
          </Link>
          <Link href="/about" className="transition-colors hover:text-[var(--ink)]">
            About
          </Link>
          <Link href="/contact" className="transition-colors hover:text-[var(--ink)]">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
