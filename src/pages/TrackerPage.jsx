import { useState } from "react";
import { Check, ChevronDown, Info, Search } from "lucide-react";
import {
  computeDifficultyBreakdown,
  computeTopicMastery,
  filterDSAProblems
} from "../utils/dsa";
import { CopyButton } from "../components/ui/CopyButton";

function difficultyBadgeStyle(difficulty) {
  if (difficulty === "Easy") {
    return "bg-[#15803D]/10 dark:bg-[#22C55E]/12 text-[#15803D] dark:text-[#22C55E] border-[#15803D]/30 dark:border-[#22C55E]/30";
  }
  if (difficulty === "Medium") {
    return "bg-[#B45309]/10 dark:bg-[#F59E0B]/12 text-[#B45309] dark:text-[#F59E0B] border-[#B45309]/30 dark:border-[#F59E0B]/30";
  }
  return "bg-[#E5482B]/10 dark:bg-[#FF5C3A]/12 text-[#E5482B] dark:text-[#FF5C3A] border-[#E5482B]/30 dark:border-[#FF5C3A]/30";
}

function statusBadgeStyle(status) {
  if (status === "Solved") {
    return "bg-[#15803D]/10 dark:bg-[#22C55E]/12 text-[#15803D] dark:text-[#22C55E]";
  }
  if (status === "In Progress") {
    return "bg-[#B45309]/10 dark:bg-[#F59E0B]/12 text-[#B45309] dark:text-[#F59E0B]";
  }
  if (status === "Revision Needed") {
    return "bg-[#E5482B]/10 dark:bg-[#FF5C3A]/12 text-[#E5482B] dark:text-[#FF5C3A]";
  }
  return "bg-[#5C5B57]/10 dark:bg-[#9A9891]/10 text-[#5C5B57] dark:text-[#9A9891]";
}

const STAGES = ["All", "Solved", "In Progress", "Revision Needed", "Unsolved"];

const TrackerPage = ({
  problems = [],
  onToggleProblem,
  onShowToast
}) => {
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [topicFilter, setTopicFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [expandedId, setExpandedId] = useState(problems[0]?.id ?? null);
  const [recentlyToggledId, setRecentlyToggledId] = useState(null);
  const breakdown = computeDifficultyBreakdown(problems);
  const topicMastery = computeTopicMastery(problems);
  const topics = Array.from(new Set(problems.map((problem) => problem.topic).filter(Boolean)));
  const filteredProblems = filterDSAProblems(
    problems,
    search,
    difficultyFilter,
    statusFilter,
    topicFilter
  );
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const safeTotal = Math.max(1, breakdown.total);
  const easyArc = breakdown.easy / safeTotal * circumference;
  const mediumArc = breakdown.medium / safeTotal * circumference;
  const hardArc = breakdown.hard / safeTotal * circumference;

  const handleToggle = (problem) => {
    onToggleProblem(problem.id);
    setRecentlyToggledId(problem.id);
    window.setTimeout(() => setRecentlyToggledId(null), 400);
    const nextState = problem.status === "Solved" ? "Revision Needed" : "Solved";
    onShowToast(`${problem.code} marked as ${nextState}`, "info");
  };

  const resetFilters = () => {
    setSearch("");
    setDifficultyFilter("All");
    setTopicFilter("All");
    setStatusFilter("All");
  };

  return <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
    <header className="animate-fade-in-up flex flex-col gap-5 border-b border-[#E3E0D8] pb-6 dark:border-[#24242B] sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl space-y-2">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E5482B] dark:text-[#FF5C3A]">
          Algorithmic Verification Ledger
        </p>
        <h1 className="font-display text-[34px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#141416] dark:text-[#F3F2EE] sm:text-[44px]">
          Question Checker &amp;{" "}
          <span className="font-editorial-italic font-normal text-[#E5482B] dark:text-[#FF5C3A]">DSA</span>{" "}
          Tracker
        </h1>
        <p className="text-sm text-[#5C5B57] dark:text-[#9A9891] sm:text-base">
          Questions, solutions, and revision notes persist in your browser.
        </p>
      </div>

      <aside
        role="note"
        className="flex max-w-md shrink-0 items-start gap-3 rounded-xl border border-[#E3E0D8] bg-white/70 px-4 py-3 dark:border-[#24242B] dark:bg-[#121216]/70"
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309] dark:text-[#F59E0B]" aria-hidden="true" />
        <p className="font-mono text-xs leading-relaxed text-[#5C5B57] dark:text-[#9A9891]">
          <span className="font-semibold text-[#141416] dark:text-[#F3F2EE]">Notice:</span>{" "}
          Question details can only be added by <strong className="font-semibold text-[#141416] dark:text-[#F3F2EE]">Devang Panchal</strong>.
        </p>
      </aside>
    </header>

    <section aria-label="DSA Analytics Overview" className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
      <article className="animate-fade-in-up theme-transition flex flex-col justify-between gap-6 rounded-2xl border border-[#E3E0D8] bg-white p-6 dark:border-[#24242B] dark:bg-[#121216]">
        <div>
          <h2 className="font-display text-lg font-bold text-[#141416] dark:text-[#F3F2EE]">Difficulty Breakdown</h2>
          <p className="font-mono text-xs tabular-nums text-[#5C5B57] dark:text-[#9A9891]" data-testid="tracker-solved-summary">
            {breakdown.solvedCount} Solved · {breakdown.inProgressCount} In Progress · {breakdown.revisionCount} Revision Needed · {breakdown.unsolvedCount} Unsolved · {breakdown.total} Total
          </p>
        </div>

        <div className="my-auto flex items-center gap-6">
          <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
            <svg viewBox="0 0 100 100" className="-rotate-90" aria-hidden="true">
              <circle cx="50" cy="50" r={radius} fill="none" stroke="currentColor" strokeWidth="12" className="text-[#EFEDE7] dark:text-[#1A1A20]" />
              <circle cx="50" cy="50" r={radius} fill="none" stroke="#22C55E" strokeWidth="12" strokeDasharray={`${easyArc} ${circumference}`} strokeDashoffset={0} />
              <circle cx="50" cy="50" r={radius} fill="none" stroke="#F59E0B" strokeWidth="12" strokeDasharray={`${mediumArc} ${circumference}`} strokeDashoffset={-easyArc} />
              <circle cx="50" cy="50" r={radius} fill="none" stroke="#FF5C3A" strokeWidth="12" strokeDasharray={`${hardArc} ${circumference}`} strokeDashoffset={-(easyArc + mediumArc)} />
            </svg>
            <div className="absolute text-center">
              <div className="font-mono text-base font-bold tabular-nums text-[#141416] dark:text-[#F3F2EE]" data-testid="donut-solved-count">
                {breakdown.solvedCount}/{breakdown.total}
              </div>
              <div className="text-[11px] text-[#5C5B57] dark:text-[#9A9891]">Solved</div>
            </div>
          </div>

          <div className="flex-1 space-y-2.5 text-sm">
            {[
              ["Easy", breakdown.easy, "bg-[#22C55E]"],
              ["Medium", breakdown.medium, "bg-[#F59E0B]"],
              ["Hard", breakdown.hard, "bg-[#FF5C3A]"]
            ].map(([label, count, color]) => <div key={label} className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[#141416] dark:text-[#F3F2EE]">
                <span className={`h-2.5 w-2.5 rounded-full ${color}`} aria-hidden="true" />
                {label}
              </span>
              <span className="font-mono font-medium tabular-nums text-[#141416] dark:text-[#F3F2EE]">{count}</span>
            </div>)}
          </div>
        </div>
      </article>

      <article className="animate-fade-in-up theme-transition flex flex-col justify-between gap-4 rounded-2xl border border-[#E3E0D8] bg-white p-6 dark:border-[#24242B] dark:bg-[#121216]" style={{ animationDelay: "70ms" }}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-[#141416] dark:text-[#F3F2EE]">Topic Mastery</h2>
          <span className="font-mono text-xs text-[#5C5B57] dark:text-[#9A9891]">{topicMastery.length} topics</span>
        </div>
        <div className="space-y-3">
          {topicMastery.map((item) => <div key={item.topic} className="space-y-1.5">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-[#141416] dark:text-[#F3F2EE]">{item.topic}</span>
              <span className="font-medium tabular-nums text-[#E5482B] dark:text-[#FF5C3A]">{item.percentage}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#EFEDE7] dark:bg-[#1A1A20]">
              <div
                style={{ transform: `scaleX(${item.percentage / 100})`, transformOrigin: "left" }}
                className="h-2 w-full rounded-full bg-[#E5482B] transition-transform duration-500 dark:bg-[#FF5C3A]"
              />
            </div>
          </div>)}
        </div>
      </article>

      <article className="animate-fade-in-up theme-transition flex flex-col justify-between gap-4 rounded-2xl border border-[#E3E0D8] bg-white p-6 dark:border-[#24242B] dark:bg-[#121216]" style={{ animationDelay: "140ms" }}>
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold text-[#141416] dark:text-[#F3F2EE]">Practice History</h2>
          <p className="font-mono text-xs text-[#5C5B57] dark:text-[#9A9891]">Date-based activity is not available yet.</p>
        </div>
        <div className="flex min-h-20 items-center justify-center rounded-xl border border-dashed border-[#E3E0D8] px-4 text-center text-sm text-[#5C5B57] dark:border-[#24242B] dark:text-[#9A9891]">
          Activity history will appear when dated activity is available.
        </div>
      </article>
    </section>

    <section aria-label="Question filters" className="rounded-2xl border border-[#E3E0D8] bg-white p-4 dark:border-[#24242B] dark:bg-[#121216] sm:p-5">
      <div className="flex min-w-0 flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5B57] dark:text-[#9A9891]" strokeWidth={1.85} aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search ID, title, or topic..."
            aria-label="Search DSA questions"
            className="w-full min-w-0 rounded-xl border border-[#E3E0D8] bg-[#F2F0EA] py-2.5 pl-10 pr-4 text-sm text-[#141416] placeholder-[#5C5B57] focus:border-[#E5482B] focus:outline-none dark:border-[#24242B] dark:bg-[#0E0E12] dark:text-[#F3F2EE] dark:placeholder-[#9A9891] dark:focus:border-[#FF5C3A]"
          />
        </div>

        <label className="sr-only" htmlFor="tracker-topic-filter">Filter by topic</label>
        <select
          id="tracker-topic-filter"
          value={topicFilter}
          onChange={(event) => setTopicFilter(event.target.value)}
          aria-label="Filter by topic"
          className="w-full min-w-[160px] shrink-0 rounded-xl border border-[#E3E0D8] bg-[#F2F0EA] px-3 py-2.5 text-sm text-[#141416] focus:border-[#E5482B] focus:outline-none dark:border-[#24242B] dark:bg-[#0E0E12] dark:text-[#F3F2EE] dark:focus:border-[#FF5C3A] sm:w-auto"
        >
          <option value="All">All Topics</option>
          {topics.map((topic) => <option key={topic} value={topic}>{topic}</option>)}
        </select>
      </div>

      <div className="mt-3 flex min-w-0 flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
        <div className="flex min-w-0 flex-wrap items-center gap-2" role="group" aria-label="Difficulty filter">
          {["All", "Easy", "Medium", "Hard"].map((difficulty) => {
            const active = difficultyFilter === difficulty;
            return <button
              key={difficulty}
              type="button"
              onClick={() => setDifficultyFilter(difficulty)}
              aria-pressed={active}
              className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-2 font-mono text-xs font-medium transition-colors ${active ? "bg-[#141416] text-white dark:bg-[#F3F2EE] dark:text-[#0A0A0C]" : "bg-[#F2F0EA] text-[#5C5B57] hover:text-[#141416] dark:bg-[#1A1A20] dark:text-[#9A9891] dark:hover:text-white"}`}
            >
              {difficulty}
            </button>;
          })}
        </div>

        <div className="flex min-w-0 flex-wrap items-center gap-2 lg:border-l lg:border-[#E3E0D8] lg:pl-3 dark:lg:border-[#24242B]" role="group" aria-label="Checking stage filter">
          {STAGES.map((stage) => {
            const active = statusFilter === stage;
            return <button
              key={stage}
              type="button"
              onClick={() => setStatusFilter(stage)}
              aria-pressed={active}
              className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-2 font-mono text-xs font-medium transition-colors ${active ? "bg-[#E5482B] text-white dark:bg-[#FF5C3A] dark:text-[#0A0A0C]" : "bg-[#F2F0EA] text-[#5C5B57] hover:text-[#141416] dark:bg-[#1A1A20] dark:text-[#9A9891] dark:hover:text-white"}`}
            >
              {stage}
            </button>;
          })}
        </div>
      </div>
      <p className="mt-3 whitespace-nowrap text-right font-mono text-[11px] tabular-nums text-[#5C5B57] dark:text-[#9A9891]">
        Showing {filteredProblems.length} of {problems.length} questions
      </p>
    </section>

    <section aria-label="DSA Questions List" className="space-y-3.5">
      {filteredProblems.length === 0 ? <div className="space-y-3 rounded-2xl border border-[#E3E0D8] bg-white p-10 text-center dark:border-[#24242B] dark:bg-[#121216]">
        <p className="text-base font-semibold text-[#141416] dark:text-[#F3F2EE]">No matching questions found</p>
        <p className="text-sm text-[#5C5B57] dark:text-[#9A9891]">Try clearing your search query or adjusting the filters.</p>
        <button type="button" onClick={resetFilters} className="rounded-xl bg-[#E5482B] px-4 py-2 text-xs font-semibold text-white dark:bg-[#FF5C3A] dark:text-[#0A0A0C]">
          Reset Filters
        </button>
      </div> : filteredProblems.map((problem) => {
        const isSolved = problem.status === "Solved";
        const isExpanded = expandedId === problem.id;
        const animateToggle = recentlyToggledId === problem.id;
        const isMcq = problem.type === "MCQ";

        return <article
          key={problem.id}
          className="theme-transition overflow-hidden rounded-2xl border border-[#E3E0D8] bg-white transition-colors hover:border-[#E5482B] dark:border-[#24242B] dark:bg-[#121216] dark:hover:border-[#FF5C3A]"
        >
          <div className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
            <div className="flex min-w-0 items-start gap-3.5 sm:items-center">
              <button
                type="button"
                onClick={() => handleToggle(problem)}
                aria-label={`Mark ${problem.title} as ${isSolved ? "Revision Needed" : "Solved"}`}
                aria-pressed={isSolved}
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors sm:mt-0 ${isSolved ? "border-[#15803D] bg-[#15803D] text-white dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-[#0A0A0C]" : "border-[#D6D3C9] bg-[#F2F0EA] text-transparent hover:border-[#15803D] dark:border-[#2A2A32] dark:bg-[#1A1A20] dark:hover:border-[#22C55E]"} ${animateToggle ? "animate-spring-pop" : ""}`}
              >
                <Check className={`h-4 w-4 ${isSolved ? "" : "opacity-0"}`} strokeWidth={2.6} aria-hidden="true" />
              </button>

              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="font-semibold text-[#E5482B] dark:text-[#FF5C3A]">{problem.code}</span>
                  <span aria-hidden="true" className="text-[#5C5B57] dark:text-[#9A9891]">·</span>
                  <span className="text-[#5C5B57] dark:text-[#9A9891]">{problem.topic}</span>
                  <span className="rounded border border-[#E3E0D8] px-1.5 py-0.5 text-[10px] uppercase text-[#5C5B57] dark:border-[#24242B] dark:text-[#9A9891]">
                    {problem.type}
                  </span>
                </div>
                <h2 className="break-words font-display text-base font-bold tracking-tight text-[#141416] dark:text-[#F3F2EE] sm:text-lg">
                  {problem.title}
                </h2>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:justify-end">
              <span className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-medium ${difficultyBadgeStyle(problem.difficulty)}`}>
                {problem.difficulty}
              </span>
              <span className={`rounded-lg px-2.5 py-1 font-mono text-xs font-medium ${statusBadgeStyle(problem.status)}`}>
                {problem.status}
              </span>
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : problem.id)}
                aria-expanded={isExpanded}
                aria-label={`${isExpanded ? "Hide" : "Show"} details for ${problem.title}`}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E3E0D8] bg-[#F2F0EA] px-3 py-1.5 text-xs font-medium text-[#141416] transition-colors hover:border-[#E5482B] dark:border-[#24242B] dark:bg-[#1A1A20] dark:text-[#F3F2EE] dark:hover:border-[#FF5C3A]"
              >
                <span>{isExpanded ? "Hide Details" : isMcq ? "View Answer" : "View Solution"}</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} strokeWidth={1.85} aria-hidden="true" />
              </button>
            </div>
          </div>

          {isExpanded && <div className="animate-fade-in-up space-y-4 border-t border-[#E3E0D8] px-4 pb-5 pt-4 dark:border-[#24242B] sm:px-5">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="rounded-md bg-[#F2F0EA] px-2.5 py-1 text-[#141416] dark:bg-[#0E0E12] dark:text-[#F3F2EE]">
                Time: <strong className="text-[#E5482B] dark:text-[#FF5C3A]">{problem.timeComplexity}</strong>
              </span>
              <span className="rounded-md bg-[#F2F0EA] px-2.5 py-1 text-[#141416] dark:bg-[#0E0E12] dark:text-[#F3F2EE]">
                Space: <strong className="text-[#B45309] dark:text-[#F59E0B]">{problem.spaceComplexity}</strong>
              </span>
              {problem.language && <span className="text-[#5C5B57] dark:text-[#9A9891]">{problem.language}</span>}
            </div>

            {problem.notes && <div className="space-y-1">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C5B57] dark:text-[#9A9891]">
                {problem.notesLabel || "Approach / Note"}
              </h3>
              <p className="text-sm leading-relaxed text-[#5C5B57] dark:text-[#9A9891]">{problem.notes}</p>
            </div>}

            {isMcq ? <>
              <div className="grid gap-2 sm:grid-cols-2">
                {problem.options.map((option) => {
                  const isCorrect = option.value === problem.correctAnswer;
                  return <div
                    key={option.label}
                    className={`flex items-start gap-3 rounded-xl border px-3.5 py-3 text-sm ${isCorrect ? "border-[#15803D]/45 bg-[#15803D]/10 text-[#166534] dark:border-[#22C55E]/45 dark:bg-[#22C55E]/10 dark:text-[#86EFAC]" : "border-[#E3E0D8] bg-[#F7F6F2] text-[#141416] dark:border-[#24242B] dark:bg-[#0E0E12] dark:text-[#F3F2EE]"}`}
                  >
                    <span className="font-mono text-xs">{option.label})</span>
                    <span className="min-w-0 flex-1">{option.value}</span>
                    {isCorrect && <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]">Correct</span>}
                  </div>;
                })}
              </div>
              <div className="rounded-xl border border-[#E3E0D8] bg-[#F7F6F2] p-4 dark:border-[#24242B] dark:bg-[#0E0E12]">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E5482B] dark:text-[#FF5C3A]">Explanation</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C5B57] dark:text-[#9A9891]">{problem.explanation}</p>
              </div>
            </> : <>
              <div className="flex flex-wrap items-center justify-end">
                <CopyButton
                  text={problem.solutionCode}
                  label="Copy Solution"
                  toastMessage={`Copied ${problem.title} solution`}
                  onCopied={(message) => onShowToast(message, "success")}
                />
              </div>
              <pre className="overflow-x-auto rounded-xl border border-[#E3E0D8] bg-[#F2F0EA] p-4 font-mono text-[13px] leading-relaxed text-[#141416] dark:border-[#24242B] dark:bg-[#0E0E12] dark:text-[#F3F2EE]">
                <code>{problem.solutionCode}</code>
              </pre>
            </>}
          </div>}
        </article>;
      })}
    </section>
  </div>;
};

export { TrackerPage };
