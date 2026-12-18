import { useEffect, useState } from "react";
const DG03PageProgress = ({ isRouteLoading }) => {
  const [scrollRatio, setScrollRatio] = useState(0);
  useEffect(() => {
    const update = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollRatio(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div
    data-testid="dg03-page-progress"
    aria-hidden="true"
    className="fixed top-0 left-0 right-0 z-[75] h-[2.5px] pointer-events-none bg-transparent"
  >
      {
    /* Scroll Depth Hairline */
  }
      <div
    style={{
      transform: `scaleX(${scrollRatio})`,
      transformOrigin: "left"
    }}
    className="h-full w-full bg-gradient-to-r from-[#FF5C3A] via-[#F59E0B] to-[#FF5C3A] transition-transform duration-100 ease-out"
  />
      {
    /* Active Route Transition Pulse */
  }
      {isRouteLoading && <div className="absolute inset-0 bg-[#FF5C3A] animate-route-sweep" />}
    </div>;
};
export {
  DG03PageProgress
};
