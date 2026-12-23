import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/portfolio";

interface ProjectCardProps {
  project: Project;
  showHighlights?: boolean;
}

export function ProjectCard({ project, showHighlights = false }: ProjectCardProps) {
  return (
    <article
      id={project.slug}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-200 hover:border-[var(--accent)]/45 hover:shadow-sm"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-subtle)]">
        <img
          src={project.image}
          alt={`${project.title} preview placeholder`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="font-mono-label absolute top-3 left-3 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-2.5 py-1 text-[10px] font-medium text-[var(--ink)] backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-[var(--ink)]">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">{project.tagline}</p>
          </div>
          <span className="font-mono-label shrink-0 text-xs text-[var(--muted)]">
            {project.year}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {project.description}
        </p>

        {showHighlights && project.highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-3 text-xs leading-relaxed text-[var(--muted)]">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-[var(--accent)]">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5 pb-5">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="font-mono-label rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-[var(--border)] pt-4">
          <span className="text-xs text-[var(--muted)]">{project.role}</span>
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                <Github className="h-3.5 w-3.5" />
                Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
              >
                Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
