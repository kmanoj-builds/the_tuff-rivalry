import { LandingHeader } from "./components/LandingHeader";
import { HeroSection } from "./components/HeroSection";
import { CommunityPillars } from "./components/CommunityPillars";
import { CaptainsRivalry } from "./components/CaptainsRivalry";
import { PlatformFeatures } from "./components/PlatformFeatures";
import { LandingFooter } from "./components/LandingFooter";

export function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <LandingHeader />
      <main>
        <HeroSection />
        <CommunityPillars />
        <CaptainsRivalry />
        <PlatformFeatures />
      </main>
      <LandingFooter />
    </div>
  );
}
