import { useEffect, useRef, useState } from "react";
const DG03Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isSplitting, setIsSplitting] = useState(false);
  const finishedRef = useRef(false);
  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setIsSplitting(true);
    window.setTimeout(() => {
      onComplete();
    }, 460);
  };
  useEffect(() => {
    const prefersReduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      onComplete();
      return;
    }
    const start = performance.now();
    const duration = 1100;
    let rafId = 0;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        window.setTimeout(finish, 160);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);
  return <div
    data-testid="dg03-preloader"
    aria-label="Portfolio studio loading sequence"
    className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#09090B] text-[#F3F2EE] p-6 sm:p-10 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isSplitting ? "opacity-0 scale-[1.02] pointer-events-none" : "opacity-100 scale-100"}`}
  >
      {
    /* Top Bar */
  }
      <div className="flex items-center justify-between border-b border-[#222228] pb-4">
        <div className="font-display text-lg font-extrabold tracking-tight">
          Devang<span className="text-[#FF5C3A]">.dev</span>
        </div>
        <button
    type="button"
    onClick={finish}
    aria-label="Skip intro animation"
    className="px-3.5 py-1.5 rounded-lg border border-[#282832] bg-[#121216] text-xs font-mono text-[#9A9891] hover:text-[#F3F2EE] hover:border-[#FF5C3A]/60 transition-colors cursor-pointer"
  >
          Skip Intro
        </button>
      </div>

      {
    /* Center Monolith Readout */
  }
      <div className="max-w-4xl w-full mx-auto space-y-6">
        <div className="flex items-baseline justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5C3A]">
              Kinetic Engineering Instrument · DG03
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-[#F3F2EE]">
              Calibrating <span className="font-editorial-italic font-normal text-[#F3F2EE]">precision</span> architecture
            </h2>
          </div>

          <span className="font-mono text-4xl sm:text-6xl font-semibold tabular-nums text-[#F3F2EE]">
            {String(progress).padStart(2, "0")}
            <span className="text-[#FF5C3A] text-2xl sm:text-3xl">%</span>
          </span>
        </div>

        {
    /* Hairline Progress Track */
  }
        <div className="h-[2px] w-full bg-[#1C1C22] overflow-hidden">
          <div
    style={{
      transform: `scaleX(${progress / 100})`,
      transformOrigin: "left"
    }}
    className="h-full w-full bg-[#FF5C3A] transition-transform duration-75"
  />
        </div>
      </div>

      {
    /* Bottom Precision Spec Row */
  }
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#222228] pt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A9891]">
        <span>Full-Stack Systems &amp; Algorithmic Craft</span>
        <span>Canvas Instrument · Ready</span>
      </div>
    </div>;
};
export {
  DG03Preloader
};
