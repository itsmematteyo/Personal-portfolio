"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  FolderGit2,
  Home,
  Mail,
  Moon,
  Search,
  Sun,
  User,
} from "lucide-react";
import { PROJECTS, SITE } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  group: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const items: PaletteItem[] = useMemo(
    () => [
      {
        id: "nav-home",
        label: "Home",
        hint: "/",
        group: "Pages",
        icon: <Home className="h-4 w-4" />,
        action: () => {
          router.push("/");
          onClose();
        },
      },
      {
        id: "nav-projects",
        label: "Projects",
        hint: "/projects",
        group: "Pages",
        icon: <FolderGit2 className="h-4 w-4" />,
        action: () => {
          router.push("/projects");
          onClose();
        },
      },
      {
        id: "nav-notes",
        label: "Notes & Write-ups",
        hint: "/notes",
        group: "Pages",
        icon: <BookOpen className="h-4 w-4" />,
        action: () => {
          router.push("/notes");
          onClose();
        },
      },
      {
        id: "nav-about",
        label: "About & Education",
        hint: "/about",
        group: "Pages",
        icon: <User className="h-4 w-4" />,
        action: () => {
          router.push("/about");
          onClose();
        },
      },
      {
        id: "nav-contact",
        label: "Contact",
        hint: "/contact",
        group: "Pages",
        icon: <Mail className="h-4 w-4" />,
        action: () => {
          router.push("/contact");
          onClose();
        },
      },
      {
        id: "act-email",
        label: copied ? "Email copied to clipboard" : "Copy email address",
        hint: SITE.email,
        group: "Actions",
        icon: copied ? <Check className="h-4 w-4 text-[var(--accent)]" /> : <Copy className="h-4 w-4" />,
        action: () => {
          navigator.clipboard?.writeText(SITE.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "act-theme",
        label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        hint: "Theme",
        group: "Actions",
        icon: theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      ...PROJECTS.slice(0, 4).map((project) => ({
        id: `proj-${project.slug}`,
        label: project.title,
        hint: project.category,
        group: "Projects",
        icon: <ArrowUpRight className="h-4 w-4" />,
        action: () => {
          router.push(`/projects#${project.slug}`);
          onClose();
        },
      })),
    ],
    [copied, onClose, router, theme, toggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--muted)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page, project, or action..."
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
          />
          <kbd className="font-mono-label rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--muted)]">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-[var(--muted)]">
              No matches found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="space-y-0.5">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-[var(--surface-subtle)]"
                  >
                    <span className="flex items-center gap-3 text-[var(--ink)]">
                      <span className="text-[var(--muted)]">{item.icon}</span>
                      <span>{item.label}</span>
                    </span>
                    <span className="font-mono-label text-[11px] text-[var(--muted)]">
                      {item.hint}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
