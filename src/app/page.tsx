import { NavigationBar } from "@/components/ui/NavigationBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { ServicesOfferedSection } from "@/components/sections/BentoServices";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { GlobalPortfolio } from "@/components/sections/GlobalPortfolio";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <div className="bg-midnight min-h-[100dvh] text-cream selection:bg-champagne/30 selection:text-champagne font-sans">
      <NavigationBar />
      <main className="flex flex-col w-full relative">
        <HeroSection />
        <WhyUsSection />
        <ServicesOfferedSection />
        <ExperienceTimeline />
        <GlobalPortfolio />
        <ContactSection />
      </main>
    </div>
  );
}
