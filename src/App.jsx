/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { INITIAL_DSA_PROBLEMS } from "./data/portfolioData";
import { hydrateStoredProblems, toggleProblemStatus } from "./utils/dsa";
import { DSA_STORAGE_KEY, parseStoredTheme, resolveIsDark, THEME_STORAGE_KEY } from "./utils/theme";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { ToastContainer } from "./components/ui/ToastContainer";
import { HomePage } from "./pages/HomePage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { ExperiencePage } from "./pages/ExperiencePage";
import { TrackerPage } from "./pages/TrackerPage";
import { DG03Preloader } from "./components/DG03Preloader";
import { DG03PageProgress } from "./components/DG03PageProgress";
const VALID_ROUTES = ["/", "/portfolio", "/experience", "/tracker"];
const LEGACY_SEEDED_PROBLEM_IDS = new Set([
  "lc-001",
  "lc-015",
  "lc-042",
  "lc-102",
  "lc-300",
  "sql-176"
]);
function normalizeRoute(pathname) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return VALID_ROUTES.includes(clean) ? clean : "/";
}
function loadStoredProblems() {
  try {
    const raw = window.localStorage.getItem(DSA_STORAGE_KEY);
    if (!raw) return INITIAL_DSA_PROBLEMS;
    const parsed = JSON.parse(raw);
    return hydrateStoredProblems(
      parsed,
      INITIAL_DSA_PROBLEMS,
      Array.from(LEGACY_SEEDED_PROBLEM_IDS)
    );
  } catch {
    return INITIAL_DSA_PROBLEMS;
  }
}
function loadStoredTheme() {
  try {
    return parseStoredTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return "system";
  }
}
function shouldSkipPreloader() {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get("autostart") === "1";
  } catch {
    return false;
  }
}
function App() {
  const [route, setRoute] = useState(() => normalizeRoute(window.location.pathname));
  const [preloaderDone, setPreloaderDone] = useState(() => shouldSkipPreloader());
  const [isRouteLoading, setIsRouteLoading] = useState(false);
  const routeTimerRef = useRef(null);
  const [themeMode, setThemeMode] = useState(() => loadStoredTheme());
  const [systemPrefersDark, setSystemPrefersDark] = useState(
    () => typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)").matches : false
  );
  const [problems, setProblems] = useState(() => loadStoredProblems());
  const [toasts, setToasts] = useState([]);
  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);
  useEffect(() => {
    if (window.location.pathname !== route) {
      window.history.replaceState({}, "", `${route}${window.location.search}${window.location.hash}`);
    }
  }, [route]);
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => setSystemPrefersDark(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  useEffect(() => {
    const isDark = resolveIsDark(themeMode, systemPrefersDark);
    document.documentElement.classList.toggle("dark", isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
    }
  }, [themeMode, systemPrefersDark]);
  useEffect(() => {
    try {
      window.localStorage.setItem(DSA_STORAGE_KEY, JSON.stringify(problems));
    } catch {
    }
  }, [problems]);
  useEffect(() => {
    return () => {
      if (routeTimerRef.current) {
        clearTimeout(routeTimerRef.current);
      }
    };
  }, []);
  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);
  const showToast = useCallback((message, kind = "info") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, kind }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);
  const handleNavigate = useCallback(
    (nextRoute) => {
      if (nextRoute !== route) {
        setIsRouteLoading(true);
        if (routeTimerRef.current) clearTimeout(routeTimerRef.current);
        routeTimerRef.current = window.setTimeout(() => {
          setIsRouteLoading(false);
        }, 420);
        window.history.pushState({}, "", nextRoute);
        setRoute(nextRoute);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [route]
  );
  const handleThemeChange = useCallback(
    (mode) => {
      setThemeMode(mode);
      const label = mode === "light" ? "Light" : mode === "dark" ? "Dark" : "System Auto";
      showToast(`Theme switched to ${label}`, "info");
    },
    [showToast]
  );
  const handleToggleProblem = useCallback((id) => {
    setProblems((prev) => toggleProblemStatus(prev, id));
  }, []);
  return <div className="min-h-screen flex flex-col bg-[#F7F6F2] dark:bg-[#0A0A0C] bg-premium-canvas text-[#141416] dark:text-[#F3F2EE] theme-transition">
      {!preloaderDone && <DG03Preloader onComplete={() => setPreloaderDone(true)} />}
      <DG03PageProgress isRouteLoading={isRouteLoading} />

      <Navbar
        currentRoute={route}
        onNavigate={handleNavigate}
        themeMode={themeMode}
        onThemeChange={handleThemeChange}
      />

      <main key={route} className="flex-1 animate-route-enter">
        {route === "/" && <HomePage problems={problems} onNavigate={handleNavigate} />}
        {route === "/portfolio" && <PortfolioPage />}
        {route === "/experience" && <ExperiencePage onShowToast={showToast} />}
        {route === "/tracker" && <TrackerPage
          problems={problems}
          onToggleProblem={handleToggleProblem}
          onShowToast={showToast}
        />}
      </main>

      <Footer />
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>;
}
export {
  App as default
};
