import { ExternalLink, FileText, Github } from "lucide-react";
import { GUVI_PROJECTS } from "../data/guviProjects";

function hasValidProjectUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;

  try {
    const protocol = new URL(value.trim()).protocol;
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

const LINK_PRESENTATION = {
  frontenddeployedurl: { label: "Live Demo — Frontend", group: "live", icon: ExternalLink },
  backenddeployedurl: { label: "Live API — Backend", group: "live", icon: ExternalLink },
  frontendsourcecode: { label: "GitHub Frontend", group: "source", icon: Github },
  frontendsourcelink: { label: "Frontend Source Link", group: "source", icon: Github },
  backendsourcecode: { label: "GitHub Backend", group: "source", icon: Github },
  githubsourcelink: { label: "GitHub Repo", group: "source", icon: Github },
  projectbriefdoc: { label: "Documentation", group: "brief", icon: FileText },
  projectbriefdescriptionlink: { label: "Project Brief Description Link", group: "brief", icon: FileText }
};

const LINK_GROUPS = [
  { id: "live", label: "Live", icon: ExternalLink },
  { id: "source", label: "Source", icon: Github },
  { id: "brief", label: "Brief", icon: FileText }
];

function normalizeProjectLinks(links) {
  const candidates = Array.isArray(links)
    ? links
    : Object.entries(links ?? {}).map(([type, value]) => typeof value === "string"
      ? { type, url: value }
      : { type, ...value });

  return candidates.flatMap((link) => {
    if (!link || typeof link !== "object") return [];
    const url = typeof link.url === "string" ? link.url.trim() : "";
    if (!hasValidProjectUrl(url)) return [];

    const typeKey = typeof link.type === "string"
      ? link.type.toLowerCase().replace(/[^a-z]/g, "")
      : "";
    const presentation = LINK_PRESENTATION[typeKey];
    const label = typeof link.label === "string" && link.label.trim()
      ? link.label.trim()
      : presentation?.label || (typeof link.type === "string" ? link.type : "");
    if (!label) return [];

    return [{
      ...link,
      url,
      label,
      group: link.group || presentation?.group || "source",
      Icon: presentation?.icon || ExternalLink
    }];
  });
}

function GuviProjectCard({ project, slotIndex }) {
  const index = project.index || String(slotIndex + 1).padStart(2, "0");
  const links = normalizeProjectLinks(project.links);
  const stack = Array.isArray(project.stack)
    ? project.stack.filter(Boolean).join(" · ")
    : typeof project.stack === "string" ? project.stack.trim() : "";

  return <article className="flex h-full min-w-0 flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-5 transition-colors duration-200 hover:border-[var(--accent-primary)]">
    <span className="font-mono text-xs tabular-nums tracking-[0.12em] text-[var(--text-secondary)]">
      {index}
    </span>

    <h3 className="mt-3 break-words font-display text-lg font-semibold text-[var(--text-primary)]">
      {project.title}
    </h3>

    {Array.isArray(project.tags) && project.tags.length > 0 && <ul className="mt-3 flex flex-wrap gap-2">
      {project.tags.map((tag) => <li
        key={tag}
        className="rounded-md border border-[var(--border-hairline)] px-2 py-1 font-mono text-[10px] text-[var(--text-secondary)]"
      >
        {tag}
      </li>)}
    </ul>}

    {stack && <p className="mt-3 break-words font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
      <span className="font-semibold text-[var(--text-primary)]">Stack:</span> {stack}
    </p>}

    <p className="mt-3 break-words text-sm leading-relaxed text-[var(--text-secondary)]">
      {project.description}
    </p>

    {links.length > 0 && <div className="mt-auto space-y-3 pt-6">
      {LINK_GROUPS.map((group) => {
        const groupLinks = links.filter((link) => link.group === group.id);
        if (groupLinks.length === 0) return null;

        return <div key={group.id} className="space-y-1.5">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            {group.label}
          </p>
          <div className="flex min-w-0 flex-wrap gap-2">
            {groupLinks.map((link, linkIndex) => {
              const Icon = link.Icon || group.icon;
              return <a
                key={`${link.type || group.id}-${linkIndex}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} — ${project.title}`}
                className="inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-2.5 py-1.5 font-mono text-[10px] leading-tight text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="break-words">{link.label}</span>
              </a>;
            })}
          </div>
        </div>;
      })}
    </div>}
  </article>;
}

function GuviProjectsSection({ guviProjects = GUVI_PROJECTS }) {
  return <section
    aria-labelledby="guvi-projects-heading"
    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)]/60 p-5 sm:p-7"
  >
    <header className="mb-6 flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span className="inline-flex rounded-md border border-[var(--border-hairline)] px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--accent-primary)]">
          GUVI
        </span>
        <h2 id="guvi-projects-heading" className="mt-3 font-display text-xl font-bold text-[var(--text-primary)]">
          GUVI Projects
        </h2>
      </div>
      <p className="text-sm text-[var(--text-secondary)]">
        Selected builds &amp; guided projects
      </p>
    </header>

    <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {guviProjects.map((project, index) => <GuviProjectCard
        key={project.id || `guvi-slot-${index}`}
        project={project}
        slotIndex={index}
      />)}
    </div>
  </section>;
}

export { GUVI_PROJECTS, GuviProjectsSection };
