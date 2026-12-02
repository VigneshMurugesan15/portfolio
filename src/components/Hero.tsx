import { motion } from 'framer-motion'
import { ArrowDownRight, Terminal } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const MARQUEE_ITEMS = [
  'REACT.JS',
  'JAVASCRIPT',
  'NODE.JS',
  'MYSQL',
  'FIREBASE',
  'HTML5 & CSS3',
  'THREE.JS & WEBGL',
  'PYTHON & RAG',
]

export function Hero({ ready }: { ready: boolean }) {
  return (
    <section className="relative flex min-h-svh flex-col justify-between overflow-hidden pt-28 pb-10 md:pt-36">
      {/* Subtle radial spotlight */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(212,255,0,0.22) 0%, rgba(56,189,248,0.08) 45%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-6 md:px-12">
        {/* Top meta bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#f4f4f0]/10 pb-5 font-mono text-xs tracking-widest text-[#8b8b93] uppercase"
        >
          <span className="inline-flex items-center gap-2 text-[#f4f4f0]">
            <Terminal className="h-3.5 w-3.5 text-[#d4ff00]" />
            {PROFILE.name} — {PROFILE.role}
          </span>
          <span>B.E. ECE &rsquo;25 · Karpagam College of Engineering</span>
          <span className="hidden sm:inline">Scroll to Explore ↓</span>
        </motion.div>

        {/* Monumental kinetic headline */}
        <h1 className="font-display text-[clamp(2.9rem,8.4vw,7.8rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-[#f4f4f0] uppercase">
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: '105%' }}
              animate={ready ? { y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Engineering
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span
              initial={{ y: '105%' }}
              animate={ready ? { y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-baseline gap-x-4 md:gap-x-6"
            >
              <span className="font-serif font-normal italic tracking-normal text-[#d4ff00] lowercase">
                resilient
              </span>
              <span>digital</span>
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: '105%' }}
              animate={ready ? { y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              flagships.
            </motion.span>
          </span>
        </h1>

        {/* Bottom split row: Bio + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 items-end gap-8 md:mt-16 md:grid-cols-12"
        >
          <p className="max-w-xl text-base leading-relaxed text-[#8b8b93] md:col-span-7 md:text-lg">
            {PROFILE.bio}
          </p>

          <div className="flex flex-wrap items-center gap-4 md:col-span-5 md:justify-end">
            <a
              href="#work"
              data-cursor="EXPLORE"
              className="group inline-flex items-center gap-3 rounded-full border border-[#f4f4f0]/20 bg-[#111114] px-6 py-3.5 font-mono text-xs tracking-widest text-[#f4f4f0] uppercase transition-all duration-300 hover:border-[#d4ff00] hover:bg-[#d4ff00] hover:text-[#09090b]"
            >
              <span>Selected Works (04)</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Infinite Kinetic Marquee */}
      <div className="mt-16 border-y border-[#f4f4f0]/10 bg-[#111114]/60 py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 font-mono text-xs tracking-[0.2em] text-[#8b8b93] uppercase">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="flex items-center gap-8 whitespace-nowrap">
              <span className="transition-colors hover:text-[#f4f4f0]">{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4ff00]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
