import HeroSection from "@/components/HeroSection";
import DiscoverySection from "@/components/DiscoverySection";
import CandleSection from "@/components/CandleSection";
import WhyMaruSection from "@/components/WhyMaruSection";
import ChaosSection from "@/components/ChaosSection";
import ComparisonSection from "@/components/ComparisonSection";
import KingSection from "@/components/KingSection";
import TokenInfo from "@/components/TokenInfo";
import CommunityCTA from "@/components/CommunityCTA";
import MaruFooter from "@/components/MaruFooter";

const Index = () => {
  return (
    <main className="overflow-hidden">
      <HeroSection />
      <DiscoverySection />
      <CandleSection />
      <WhyMaruSection />
      <ChaosSection />
      <ComparisonSection />
      <KingSection />
      <TokenInfo />
      <CommunityCTA />
      <MaruFooter />
    </main>
  );
};

export default Index;
