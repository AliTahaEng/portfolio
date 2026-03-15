import { SpaceBackground } from './components/SpaceBackground'
import { Navbar } from './components/layout/Navbar'
import { HeroSection } from './components/hero/HeroSection'
import { AboutSection } from './components/about/AboutSection'
import { SkillsSection } from './components/skills/SkillsSection'
import { ProjectsSection } from './components/projects/ProjectsSection'
import { ExperienceSection } from './components/experience/ExperienceSection'
import { CertificationsSection } from './components/certifications/CertificationsSection'
import { PublicationSection } from './components/publication/PublicationSection'
import { ContactSection } from './components/contact/ContactSection'

function SectionDivider() {
  return <div className="section-divider" aria-hidden="true" />
}

function App() {
  return (
    <div className="relative min-h-screen text-white">
      <SpaceBackground />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <SkillsSection />
        <SectionDivider />
        <ProjectsSection />
        <SectionDivider />
        <ExperienceSection />
        <SectionDivider />
        <CertificationsSection />
        <SectionDivider />
        <PublicationSection />
        <SectionDivider />
        <ContactSection />
      </main>
    </div>
  )
}

export default App
