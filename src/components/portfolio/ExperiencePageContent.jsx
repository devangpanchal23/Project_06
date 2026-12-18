import { useEffect, useRef, useState } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { MILESTONES } from "../../data/portfolioData";

const FILTERS = [
  { id: "all", label: "All milestones" },
  { id: "development", label: "Development" },
  { id: "education", label: "Education" }
];

const ExperiencePageContent = () => {
  const [filter, setFilter] = useState("all");
  const [spineProgress, setSpineProgress] = useState(0.35);
  const timelineRef = useRef(null);
  const milestones = filter === "all" ? MILESTONES : MILESTONES.filter((item) => item.type === filter);

  useEffect(() => {
    const updateSpine = () => {
      const element = timelineRef.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const progress = (window.innerHeight * 0.72 - rect.top) / Math.max(rect.height, 1);
      setSpineProgress(Math.max(0.18, Math.min(1, progress)));
    };

    updateSpine();
    window.addEventListener("scroll", updateSpine, { passive: true });
    window.addEventListener("resize", updateSpine);
    return () => {
      window.removeEventListener("scroll", updateSpine);
      window.removeEventListener("resize", updateSpine);
    };
  }, [filter]);

  return <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
    <header className="space-y-2 border-b border-[var(--border-hairline)] pb-6">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">Education & development</p>
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">My timeline</h1>
      <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
        Education and development milestones.
      </p>
    </header>

    <div role="tablist" aria-label="Filter timeline milestones" className="flex gap-2 overflow-x-auto pb-1">
      {FILTERS.map((item) => <button
        key={item.id}
        type="button"
        role="tab"
        aria-selected={filter === item.id}
        onClick={() => setFilter(item.id)}
        className={`shrink-0 rounded-lg px-4 py-2 text-sm transition-colors ${filter === item.id ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]" : "border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`}
      >
        {item.label}
      </button>)}
    </div>

    <div ref={timelineRef} className="relative space-y-5 pl-8 sm:pl-11">
      <div aria-hidden="true" className="absolute bottom-2 left-3 top-2 w-px bg-[var(--border-hairline)] sm:left-4" />
      <div
        aria-hidden="true"
        style={{ transform: `scaleY(${spineProgress})`, transformOrigin: "top" }}
        className="absolute bottom-2 left-3 top-2 w-px bg-[var(--accent-primary)] sm:left-4"
      />
      {milestones.map((item) => <article
        key={item.id}
        className="relative rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-6"
      >
        <span
          aria-hidden="true"
          className="absolute -left-[29px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--bg-canvas)] bg-[var(--accent-primary)] sm:-left-[37px]"
        >
          {item.type === "education"
            ? <GraduationCap className="h-3 w-3 text-white" aria-hidden="true" />
            : <Briefcase className="h-3 w-3 text-white" aria-hidden="true" />}
        </span>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-primary)]">
              {item.type === "education" ? "Education" : "Development"} · {item.period}
            </p>
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">{item.roleOrDegree}</h2>
            {item.organization && <p className="text-sm text-[var(--text-secondary)]">{item.organization}</p>}
          </div>
          {item.location && <span className="text-sm text-[var(--text-secondary)]">{item.location}</span>}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{item.summary}</p>
      </article>)}
    </div>
  </div>;
};

export { ExperiencePageContent };
