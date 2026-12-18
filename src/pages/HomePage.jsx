import { useState } from "react";
import { PortfolioHomePageContent } from "../components/portfolio/PortfolioSections";
import { HeroInstrument } from "../components/HeroInstrument";

const HomePage = ({ problems, onNavigate }) => {
  const [instrumentMode, setInstrumentMode] = useState("wave");

  return <PortfolioHomePageContent
    visual={<HeroInstrument
      mode={instrumentMode}
      onModeChange={setInstrumentMode}
      problems={problems}
      onNavigate={onNavigate}
    />}
    onNavigate={onNavigate}
  />;
};

export { HomePage };
