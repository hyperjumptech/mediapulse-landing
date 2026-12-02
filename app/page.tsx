import { HeroSection } from "@/app/components/hero-section";
import { CustomSolutionsSection } from "@/app/components/custom-solutions-section";
import { HowItWorksSection } from "@/app/components/how-it-works-section";
import { CTASection } from "./components/cta-section";
import { ProblemSection } from "./components/problem-section";
import { KeyFeaturesSection } from "./components/key-features";
import { WhyUsSection } from "./components/why-us";
import { TechnologySection } from "./components/technology";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <KeyFeaturesSection />
      <HowItWorksSection />
      <TechnologySection />
      <WhyUsSection />
      <CTASection />
    </>
  );
}
