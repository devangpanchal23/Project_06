import { useEffect, useRef, useState } from "react";
import { Menu, Monitor, Moon, Sun, X } from "lucide-react";
const NAV_LINKS = [
  { route: "/", label: "Home" },
  { route: "/portfolio", label: "Portfolio" },
  { route: "/experience", label: "Experience" },
  { route: "/tracker", label: "Question Checker" }
];
const Navbar = ({
  currentRoute,
  onNavigate,
  themeMode,
  onThemeChange
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const touchStartX = useRef(null);
  const drawerRef = useRef(null);
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);
  const handleLinkClick = (e, route) => {
    e.preventDefault();
    onNavigate(route);
    setDrawerOpen(false);
  };
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX < -45) {
      setDrawerOpen(false);
    }
    touchStartX.current = null;
  };
  const themeOptions = [
    { mode: "light", label: "Light", Icon: Sun },
    { mode: "dark", label: "Dark", Icon: Moon },
    { mode: "system", label: "System", Icon: Monitor }
  ];
  return <>
      <header
    className="sticky top-0 z-50 bg-[#F7F6F2]/85 dark:bg-[#0A0A0C]/90 backdrop-blur-xl border-b border-[var(--border-hairline)] text-[var(--text-primary)] theme-transition"
  >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
          {
    /* Left: Hamburger (mobile) + Bespoke Monogram */
  }
          <div className="flex items-center gap-3 shrink-0">
            <button
    type="button"
    onClick={() => setDrawerOpen(true)}
    aria-label="Open navigation menu"
    aria-expanded={drawerOpen}
    className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[var(--text-primary)] hover:bg-[var(--text-primary)]/5 transition-colors cursor-pointer"
  >
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            </button>
            <a
    href="/"
    onClick={(e) => handleLinkClick(e, "/")}
    className="font-display text-lg font-extrabold tracking-tight text-[var(--text-primary)] hover:opacity-80 transition-transform duration-200 hover:scale-[1.03] whitespace-nowrap shrink-0"
  >
              Devang<span className="text-[#FF5C3A]">.dev</span>
            </a>
          </div>

          {
    /* Center: Desktop Nav Links */
  }
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(({ route, label }) => {
    const active = currentRoute === route;
    return <a
      key={route}
      href={route}
      onClick={(e) => handleLinkClick(e, route)}
      aria-current={active ? "page" : void 0}
      className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${active ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`}
    >
                  {label}
                  {active && <span
      aria-hidden="true"
      className="absolute left-0 right-0 -bottom-[2px] h-[2px] rounded-full bg-[#FF5C3A]"
    />}
                </a>;
  })}
          </nav>

          {
    /* Right: 3-state theme toggle */
  }
          <div
    role="group"
    aria-label="Theme mode"
    className="flex items-center gap-0.5 p-1 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] shrink-0"
  >
            {themeOptions.map(({ mode, label, Icon }) => {
    const active = themeMode === mode;
    return <button
      key={mode}
      type="button"
      onClick={() => onThemeChange(mode)}
      aria-label={`Set theme to ${label}`}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.97] cursor-pointer ${active ? "bg-[var(--accent-primary)] text-[#0A0A0C] font-semibold" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`}
    >
                  <Icon className="w-3.5 h-3.5" strokeWidth={1.85} aria-hidden="true" />
                  <span className="hidden lg:inline">{label}</span>
                </button>;
  })}
          </div>
        </div>
      </header>

      {
    /* Mobile Swipeable Left Drawer (<= 768px) */
  }
      {drawerOpen && <div className="fixed inset-0 z-[60] md:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation drawer">
          <div
    onClick={() => setDrawerOpen(false)}
    className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
    aria-hidden="true"
  />
          <aside
    ref={drawerRef}
    onTouchStart={handleTouchStart}
    onTouchEnd={handleTouchEnd}
    className="fixed top-0 left-0 bottom-0 w-[280px] bg-[#0A0A0C] text-[#F3F2EE] border-r border-[#24242B] p-5 flex flex-col justify-between shadow-2xl"
  >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#24242B]">
                <a
    href="/"
    onClick={(e) => handleLinkClick(e, "/")}
    className="font-display text-lg font-extrabold tracking-tight text-[#F3F2EE]"
  >
                  Devang<span className="text-[#FF5C3A]">.dev</span>
                </a>
                <button
    type="button"
    onClick={() => setDrawerOpen(false)}
    aria-label="Close navigation menu"
    className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#9A9891] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
  >
                  <X className="w-5 h-5" strokeWidth={1.75} />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-5 flex flex-col gap-1.5">
                {NAV_LINKS.map(({ route, label }) => {
    const active = currentRoute === route;
    return <a
      key={route}
      href={route}
      onClick={(e) => handleLinkClick(e, route)}
      aria-current={active ? "page" : void 0}
      className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${active ? "bg-[#FF5C3A]/15 text-white border border-[#FF5C3A]/50" : "text-[#9A9891] hover:text-white hover:bg-white/5"}`}
    >
                      <span>{label}</span>
                      {active && <span className="w-2 h-2 rounded-full bg-[#FF5C3A]" aria-hidden="true" />}
                    </a>;
  })}
              </nav>
            </div>

            <div className="pt-4 border-t border-[#24242B]">
              <p className="text-xs text-[#9A9891] mb-2">Swipe left or tap outside to close</p>
            </div>
          </aside>
        </div>}
    </>;
};
export {
  Navbar
};
