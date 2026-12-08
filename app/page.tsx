import { PortfolioShell } from "./components/portfolio-shell";
import { HeroSection } from "./sections/hero-section";
import { ProjectsSection } from "./sections/projects-section";
import { ProofSection } from "./sections/proof-section";
import { HowIWorkSection } from "./sections/how-i-work-section";
import { ToolkitSection } from "./sections/toolkit-section";
import { ExperienceSection } from "./sections/experience-section";
import { ResumeRecognitionSection } from "./sections/resume-recognition-section";
import { ContactSection } from "./sections/contact-section";

export default function Home() {
  return (
    <>
      <a href="#main-content" className="fixed left-5 top-4 z-50 -translate-y-24 bg-cyan-300 px-5 py-3 text-sm font-semibold text-zinc-950 focus:translate-y-0">Skip to content</a>
      <PortfolioShell />
      <main id="main-content" tabIndex={-1} className="relative min-h-screen bg-[#0a0a0a] text-white">
        <HeroSection />
        <ProjectsSection />
        <ProofSection />
        <HowIWorkSection />
        <ToolkitSection />
        <ExperienceSection />
        <ResumeRecognitionSection />
        <ContactSection />
      </main>
    </>
  );
}
