import { GuviProjectsSection } from "../GuviProjectsSection";

const PortfolioPageContent = () => <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
  <header className="space-y-2 border-b border-[var(--border-hairline)] pb-6">
    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">Portfolio</p>
    <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">Projects</h1>
    <p className="text-sm text-[var(--text-secondary)]">GUVI projects and guided builds.</p>
  </header>

  <GuviProjectsSection />
</div>;

export { PortfolioPageContent };
