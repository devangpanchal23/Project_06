import { ArrowUpRight, Github } from "lucide-react";
import { PORTFOLIO_PROFILE, SERVICES, TECH_STACK_CATEGORIES } from "../../data/portfolioData";
import { GuviProjectsSection } from "../GuviProjectsSection";

const ServicesOverview = () => <section aria-labelledby="services-heading" className="space-y-7">
  <div className="flex flex-col gap-2 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">Services</p>
      <h2 id="services-heading" className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
        What I do
      </h2>
    </div>
    <p className="text-sm text-[var(--text-secondary)]">Frontend craft through full-stack delivery.</p>
  </div>

  <div className="grid gap-4 md:grid-cols-3">
    {SERVICES.map((service) => <article
      key={service.id}
      className="theme-transition rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-6"
    >
      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{service.description}</p>
      <ul className="mt-4 space-y-2">
        {service.items.map((item) => <li key={item} className="flex gap-2 text-sm text-[var(--text-primary)]">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
          <span>{item}</span>
        </li>)}
      </ul>
    </article>)}
  </div>

  <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-5">
    <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
      Tech stack categories
    </span>
    {TECH_STACK_CATEGORIES.map((category) => <span
      key={category}
      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)]"
    >
      {category}
    </span>)}
  </div>
</section>;

const PortfolioHomePageContent = ({
  visual,
  onNavigate
}) => <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
  <section aria-labelledby="portfolio-hero-heading" className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
    <div className="space-y-6 lg:col-span-5">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
          DEVANG PANCHAL · FULL-STACK DEVELOPER
        </p>
      </div>

      <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-primary)]">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
        {PORTFOLIO_PROFILE.availability}
      </p>

      <div>
        <h1 id="portfolio-hero-heading" className="font-display text-4xl font-extrabold leading-tight tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">
          {PORTFOLIO_PROFILE.name}
        </h1>
        <p className="mt-2 font-editorial-italic text-2xl text-[var(--accent-primary)] sm:text-3xl">
          {PORTFOLIO_PROFILE.role}
        </p>
      </div>

      <div className="space-y-3">
        <p className="text-lg font-medium leading-relaxed text-[var(--text-primary)]">
          {PORTFOLIO_PROFILE.tagline}
        </p>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          {PORTFOLIO_PROFILE.bio}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate("/portfolio")}
          className="rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[#0A0A0C] transition hover:brightness-105"
        >
          Explore Projects
        </button>
        <button
          type="button"
          onClick={() => onNavigate("/experience")}
          className="rounded-xl border border-[var(--border-hairline)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
        >
          View timeline
        </button>
      </div>

      <div className="flex flex-wrap gap-4 font-mono text-xs">
        <a
          href={PORTFOLIO_PROFILE.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
        >
          buildwithdevang.tech <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a
          href={PORTFOLIO_PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" /> GitHub
        </a>
      </div>
    </div>

    {visual && <div className="min-w-0 lg:col-span-7">{visual}</div>}
  </section>

  <ServicesOverview />
  <section aria-labelledby="home-projects-heading" className="space-y-5">
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">Portfolio</p>
      <h2 id="home-projects-heading" className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
        Projects
      </h2>
    </div>
    <GuviProjectsSection />
  </section>
</div>;

export {
  PortfolioHomePageContent,
  ServicesOverview
};
