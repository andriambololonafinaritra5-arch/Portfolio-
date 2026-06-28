import { Sidebar } from "@/components/sidebar"
import { AboutSection } from "@/components/sections/about-section"
import { EducationSection } from "@/components/sections/education-section"
import { SkillsSection } from "@/components/sections/skills-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { ContactSection } from "@/components/sections/contact-section"

export default function Page() {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-6 md:px-12 lg:px-16">
      <div className="lg:flex lg:justify-between lg:gap-12">
        <Sidebar />
        <main className="pt-16 lg:w-[56%] lg:py-24">
          <div className="flex flex-col gap-20">
            <AboutSection />
            <EducationSection />
            <SkillsSection />
            <ProjectsSection />
            <ContactSection />
          </div>
        </main>
      </div>
    </div>
  )
}
