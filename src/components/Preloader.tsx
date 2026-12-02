import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROFILE } from '../data/portfolio'

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 100
    }
    return 0
  })
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      const t = setTimeout(() => {
        setIsVisible(false)
        onComplete()
      }, 150)
      return () => clearTimeout(t)
    }

    let current = 0
    const interval = setInterval(() => {
      const increment = current < 70 ? Math.floor(Math.random() * 14) + 8 : Math.floor(Math.random() * 8) + 4
      current = Math.min(100, current + increment)
      setProgress(current)

      if (current >= 100) {
        clearInterval(interval)
        setTimeout(() => {
          setIsVisible(false)
          onComplete()
        }, 320)
      }
    }, 45)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#09090b] px-6 py-8 md:px-12 md:py-10"
        >
          <div className="flex items-center justify-between font-mono text-xs tracking-widest text-[#8b8b93] uppercase">
            <span>{PROFILE.name} — Portfolio &rsquo;26</span>
            <span>Initializing Experience</span>
          </div>

          <div className="flex flex-col items-start gap-4">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-3xl italic text-[#f4f4f0]/80 md:text-5xl"
              >
                Crafting systems that move.
              </motion.p>
            </div>
            <div className="h-px w-full bg-[#f4f4f0]/10 overflow-hidden">
              <motion.div
                className="h-full bg-[#d4ff00]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear', duration: 0.05 }}
              />
            </div>
          </div>

          <div className="flex items-end justify-between">
            <span className="font-mono text-xs text-[#8b8b93]">
              FULL STACK ARCHITECTURE / UI CRAFT
            </span>
            <span className="font-display text-6xl font-extrabold tracking-tighter text-[#f4f4f0] tabular-nums md:text-8xl">
              {String(progress).padStart(3, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
