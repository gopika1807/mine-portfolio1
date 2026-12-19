import { HeroSection } from "./components/HeroSection";
import { PortfolioSections } from "./components/PortfolioSections";

export default function App() {
  return (
    <div className="bg-[#0C0C0C] min-h-screen" style={{ overflowX: "clip" }}>
      <HeroSection />
      <PortfolioSections />
    </div>
  );
}
