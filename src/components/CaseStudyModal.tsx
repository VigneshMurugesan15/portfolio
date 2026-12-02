import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight, Code2 } from 'lucide-react'
import type { Project } from '../data/portfolio'
import { ProjectArtwork } from './ProjectArtwork'

interface CaseStudyModalProps {
  project: Project | null
  onClose: () => void
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex justify-end bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            className="relative h-full w-full max-w-3xl overflow-y-auto border-l border-[#f4f4f0]/15 bg-[#09090b] p-6 md:p-12"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#f4f4f0]/10 pb-6">
              <span className="font-mono text-xs tracking-widest text-[#d4ff00] uppercase">
                Case Study {project.index} · {project.year}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f4f4f0]/15 text-[#f4f4f0] transition-colors hover:border-[#d4ff00] hover:bg-[#d4ff00] hover:text-[#09090b]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Title */}
            <div className="mt-8">
              <h2 className="font-display text-4xl font-extrabold tracking-tight text-[#f4f4f0] md:text-5xl">
                {project.title}
              </h2>
              <p className="mt-2 font-serif text-2xl italic text-[#f4f4f0]/75">
                {project.subtitle}
              </p>
            </div>

            {/* Visual Preview */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#f4f4f0]/15">
              <ProjectArtwork project={project} className="h-64 w-full md:h-80" />
            </div>

            {/* Metrics */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#f4f4f0]/10 py-6">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="font-display text-2xl font-bold text-[#d4ff00] md:text-3xl">
                    {metric.value}
                  </div>
                  <div className="mt-1 font-mono text-[11px] tracking-wider text-[#8b8b93] uppercase">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Role & Client */}
            <div className="mt-8 grid grid-cols-2 gap-6 font-mono text-xs">
              <div>
                <span className="text-[#8b8b93] uppercase">Role</span>
                <p className="mt-1 text-sm text-[#f4f4f0]">{project.role}</p>
              </div>
              <div>
                <span className="text-[#8b8b93] uppercase">Client / Org</span>
                <p className="mt-1 text-sm text-[#f4f4f0]">{project.client}</p>
              </div>
            </div>

            {/* Narrative */}
            <div className="mt-8 space-y-6 text-base leading-relaxed text-[#8b8b93]">
              <div>
                <h3 className="font-mono text-xs tracking-widest text-[#f4f4f0] uppercase">
                  Overview
                </h3>
                <p className="mt-2">{project.summary}</p>
              </div>
              <div>
                <h3 className="font-mono text-xs tracking-widest text-[#f4f4f0] uppercase">
                  The Engineering Challenge
                </h3>
                <p className="mt-2">{project.challenge}</p>
              </div>
              <div>
                <h3 className="font-mono text-xs tracking-widest text-[#f4f4f0] uppercase">
                  Architecture &amp; Solution
                </h3>
                <p className="mt-2">{project.solution}</p>
              </div>
            </div>

            {/* Stack */}
            <div className="mt-8">
              <h3 className="font-mono text-xs tracking-widest text-[#f4f4f0] uppercase">
                Technology Stack
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#f4f4f0]/15 bg-[#111114] px-3.5 py-1.5 font-mono text-xs text-[#f4f4f0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="mt-10 flex flex-wrap gap-4 border-t border-[#f4f4f0]/10 pt-8">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#d4ff00] px-6 py-3 font-mono text-xs font-medium tracking-wider text-[#09090b] uppercase transition-transform hover:scale-[1.02]"
              >
                <span>Live Deployment</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#f4f4f0]/20 bg-[#111114] px-6 py-3 font-mono text-xs tracking-wider text-[#f4f4f0] uppercase transition-colors hover:border-[#f4f4f0]"
              >
                <Code2 className="h-4 w-4" />
                <span>Source Code</span>
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
