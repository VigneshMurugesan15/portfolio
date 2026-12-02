import { useState, useRef } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react'
import { PROJECTS, type Project, type ProjectCategory } from '../data/portfolio'
import { ProjectArtwork } from './ProjectArtwork'

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'Frontend', 'Backend API', '3D / WebGL']

interface WorkIndexProps {
  onSelectProject: (project: Project) => void
}

export function WorkIndex({ onSelectProject }: WorkIndexProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')
  const [viewMode, setViewMode] = useState<'index' | 'grid'>('index')
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const previewX = useSpring(mouseX, { damping: 24, stiffness: 260 })
  const previewY = useSpring(mouseY, { damping: 24, stiffness: 260 })

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left + 28)
    mouseY.set(e.clientY - rect.top - 110)
  }

  return (
    <section id="work" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#f4f4f0]/12 pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs tracking-widest text-[#d4ff00] uppercase">
              01 / Selected Works
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#f4f4f0] uppercase md:text-6xl">
              Case{' '}
              <span className="font-serif font-normal italic text-[#f4f4f0]/80 lowercase">
                archive
              </span>
            </h2>
          </div>

          {/* Controls: Filter + View Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-4 py-1.5 font-mono text-xs tracking-wider uppercase transition-all ${
                      isActive
                        ? 'bg-[#d4ff00] text-[#09090b] font-medium'
                        : 'border border-[#f4f4f0]/12 bg-[#111114] text-[#8b8b93] hover:border-[#f4f4f0]/30 hover:text-[#f4f4f0]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center rounded-full border border-[#f4f4f0]/12 bg-[#111114] p-1">
              <button
                type="button"
                onClick={() => setViewMode('index')}
                aria-label="Editorial index view"
                className={`rounded-full p-2 transition-colors ${
                  viewMode === 'index' ? 'bg-[#f4f4f0] text-[#09090b]' : 'text-[#8b8b93] hover:text-[#f4f4f0]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Visual grid view"
                className={`rounded-full p-2 transition-colors ${
                  viewMode === 'grid' ? 'bg-[#f4f4f0] text-[#09090b]' : 'text-[#8b8b93] hover:text-[#f4f4f0]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Index View with Floating Preview */}
        {viewMode === 'index' ? (
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoveredProject(null)}
            className="relative"
          >
            {/* Floating Preview Card (Desktop) */}
            <AnimatePresence>
              {hoveredProject && (
                <motion.div
                  key={hoveredProject.id}
                  style={{ x: previewX, y: previewY }}
                  initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none absolute top-0 left-0 z-30 hidden w-[340px] overflow-hidden rounded-2xl border border-[#f4f4f0]/20 bg-[#111114] shadow-2xl shadow-black/80 lg:block"
                >
                  <ProjectArtwork project={hoveredProject} className="h-[210px] w-full" />
                  <div className="flex items-center justify-between border-t border-[#f4f4f0]/10 px-4 py-3 font-mono text-[11px] text-[#8b8b93]">
                    <span>{hoveredProject.stack.slice(0, 3).join(' · ')}</span>
                    <span className="text-[#d4ff00]">{hoveredProject.metrics[0]?.value}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="divide-y divide-[#f4f4f0]/10 border-b border-[#f4f4f0]/10">
              {filteredProjects.map((project, idx) => (
                <motion.button
                  key={project.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  onMouseEnter={() => setHoveredProject(project)}
                  onClick={() => onSelectProject(project)}
                  data-cursor="VIEW CASE"
                  className="group flex w-full flex-col gap-4 py-7 text-left transition-colors hover:bg-[#111114]/60 md:flex-row md:items-center md:justify-between md:px-4 md:py-9"
                >
                  <div className="flex items-baseline gap-6 md:gap-10">
                    <span className="font-mono text-xs text-[#8b8b93] transition-colors group-hover:text-[#d4ff00]">
                      {project.index}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#f4f4f0] transition-transform duration-300 group-hover:translate-x-2 md:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#8b8b93] md:text-base">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-8 pl-10 md:pl-0">
                    <div className="hidden flex-wrap gap-2 xl:flex">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#f4f4f0]/10 px-3 py-1 font-mono text-[11px] text-[#8b8b93]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-6 font-mono text-xs text-[#8b8b93]">
                      <span className="uppercase">{project.category}</span>
                      <span>{project.year}</span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f4f4f0]/15 text-[#f4f4f0] transition-all duration-300 group-hover:border-[#d4ff00] group-hover:bg-[#d4ff00] group-hover:text-[#09090b]">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        ) : (
          /* Visual Bento Grid View */
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <motion.button
                key={project.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => onSelectProject(project)}
                data-cursor="VIEW CASE"
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#f4f4f0]/12 bg-[#111114] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#d4ff00]/50 ${
                  idx === 0 ? 'md:col-span-2' : ''
                }`}
              >
                <ProjectArtwork
                  project={project}
                  className="h-56 w-full transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-[#8b8b93]">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-bold text-[#f4f4f0] group-hover:text-[#d4ff00]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#8b8b93]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[#f4f4f0]/10 pt-4">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[#18181d] px-2.5 py-1 font-mono text-[11px] text-[#f4f4f0]/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
