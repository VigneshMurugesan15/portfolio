import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return !isTouch && !reducedMotion
  })
  const [label, setLabel] = useState<string | null>(null)
  const [isPressed, setIsPressed] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 28, stiffness: 380, mass: 0.4 }
  const x = useSpring(cursorX, springConfig)
  const y = useSpring(cursorY, springConfig)

  useEffect(() => {
    if (!enabled) return

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]')
      if (target) {
        setLabel(target.getAttribute('data-cursor'))
      } else {
        setLabel(null)
      }
    }

    const down = () => setIsPressed(true)
    const up = () => setIsPressed(false)

    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
    }
  }, [enabled, cursorX, cursorY])

  if (!enabled) return null

  return (
    <motion.div
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-[95] -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      <motion.div
        animate={{
          width: label ? 'auto' : isPressed ? 10 : 14,
          height: label ? 32 : isPressed ? 10 : 14,
          paddingLeft: label ? 14 : 0,
          paddingRight: label ? 14 : 0,
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className={`flex items-center justify-center rounded-full font-mono text-[11px] font-medium tracking-wider uppercase transition-colors duration-150 ${
          label
            ? 'bg-[#d4ff00] text-[#09090b] shadow-lg shadow-[#d4ff00]/20'
            : 'border border-[#f4f4f0]/60 bg-[#f4f4f0]/15 backdrop-blur-xs'
        }`}
      >
        {label && <span className="whitespace-nowrap">{label}</span>}
      </motion.div>
    </motion.div>
  )
}
