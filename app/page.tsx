import { Footer } from "@/components/layout/Footer";
import { HeroAboutCableBridge } from "@/components/layout/HeroAboutCableBridge";
import { AboutSection } from "@/components/sections/AboutSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { DevelopmentJourneySection } from "@/components/sections/DevelopmentJourneySection";
import { EducationSection } from "@/components/sections/EducationSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";

export default function Home() {
  return (
    <div className="flex min-h-dvh w-full flex-col bg-cream">
      <main className="w-full flex-1">
        <HeroAboutCableBridge
          hero={<HeroSection />}
          about={<AboutSection />}
        />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <DevelopmentJourneySection />
        <CertificationsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
