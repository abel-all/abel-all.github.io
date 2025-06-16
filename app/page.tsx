import CertifacationsSection from "@/components/layout/CertifacationsSection";
import EducationSection from "@/components/layout/EducationSection";
import FrameworkGrid from "@/components/layout/FrameworkGrid";
import HeroSection from "@/components/layout/HeroSection";
import ProjectsSection from "@/components/layout/ProjectsSection";

export default function Home() {
  return (
    <div className="container mx-auto px-6 flex flex-col gap-28 mt-28 h-[4000px]">
      <HeroSection />
      <FrameworkGrid />
      <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
        <ProjectsSection />
      </div>
      <CertifacationsSection />
      <EducationSection />
    </div>
  );
}
