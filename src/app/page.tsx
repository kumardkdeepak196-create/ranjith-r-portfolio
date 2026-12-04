import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ExpertiseSection } from "@/components/ExpertiseCard";
import { SkillsGrid } from "@/components/SkillsGrid";
import { ToolsGrid } from "@/components/ToolsGrid";
import { ProjectsSection } from "@/components/ProjectCard";
import { BrandGrid } from "@/components/BrandGrid";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <ExpertiseSection />
        <SkillsGrid />
        <ToolsGrid />
        <ProjectsSection />
        <BrandGrid />
        <ExperienceTimeline />
        <About />
        <Education />
        <ContactForm />
      </main>
      <Footer />
      <BackToTop variant="floating" />
    </div>
  );
}
