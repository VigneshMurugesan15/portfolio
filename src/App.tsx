import { useState, useCallback } from 'react'
import { MotionConfig } from 'framer-motion'
import type { Project } from './data/portfolio'
import { Preloader } from './components/Preloader'
import { CustomCursor } from './components/CustomCursor'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { WorkIndex } from './components/WorkIndex'
import { CapabilitiesBento } from './components/CapabilitiesBento'
import { AboutSection } from './components/AboutSection'
import { ContactFooter } from './components/ContactFooter'
import { CaseStudyModal } from './components/CaseStudyModal'

export function App() {
  const [ready, setReady] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const handlePreloaderComplete = useCallback(() => {
    setReady(true)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#09090b] text-[#f4f4f0]">
        <div className="grain-overlay" aria-hidden="true" />
        <Preloader onComplete={handlePreloaderComplete} />
        <CustomCursor />
        <Navbar />

        <main>
          <Hero ready={ready} />
          <WorkIndex onSelectProject={setSelectedProject} />
          <CapabilitiesBento />
          <AboutSection />
        </main>

        <ContactFooter />
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  )
}

export default App
