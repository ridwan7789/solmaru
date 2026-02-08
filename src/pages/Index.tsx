import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DiscoverySection from "@/components/DiscoverySection";
import CandleSection from "@/components/CandleSection";
import WhyMaruSection from "@/components/WhyMaruSection";
import MemeCarousel from "@/components/MemeCarousel";
import ChaosSection from "@/components/ChaosSection";
import ComparisonSection from "@/components/ComparisonSection";
import KingSection from "@/components/KingSection";
import TokenInfo from "@/components/TokenInfo";
import CommunityCTA from "@/components/CommunityCTA";
import MaruFooter from "@/components/MaruFooter";

const Index = () => {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        <HeroSection />
        <DiscoverySection />
        <CandleSection />
        <WhyMaruSection />
        <MemeCarousel />
        <ChaosSection />
        <ComparisonSection />
        <KingSection />
        <TokenInfo />
        <CommunityCTA />
        <MaruFooter />
      </main>
    </>
  );
};

export default Index;
