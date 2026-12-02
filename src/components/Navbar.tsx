import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [time, setTime] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
        setTime(formatted)
      } catch {
        setTime('12:00')
      }
    }
    updateClock()
    const id = setInterval(updateClock, 15000)

    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      clearInterval(id)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#f4f4f0]/10 bg-[#09090b]/80 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-12">
        <a
          href="#"
          className="group flex items-center gap-3 font-display text-lg font-extrabold tracking-tight text-[#f4f4f0]"
          data-cursor="TOP"
        >
          <span>{PROFILE.monogram}</span>
          <span className="hidden h-4 w-px bg-[#f4f4f0]/20 sm:inline-block" />
          <span className="hidden font-mono text-[11px] font-normal tracking-wider text-[#8b8b93] uppercase sm:inline-block">
            {PROFILE.location} · {time || '--:--'}
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative font-mono text-xs tracking-widest text-[#8b8b93] uppercase transition-colors hover:text-[#f4f4f0]"
            >
              <span>{item.label}</span>
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#d4ff00] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 rounded-full border border-[#f4f4f0]/12 bg-[#111114] px-3 py-1.5 lg:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d4ff00] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d4ff00]" />
            </span>
            <span className="font-mono text-[11px] tracking-wider text-[#f4f4f0]/80 uppercase">
              {PROFILE.availability}
            </span>
          </div>

          <a
            href="#contact"
            data-cursor="LET'S TALK"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f4f0] px-4 py-2 font-mono text-xs font-medium tracking-wider text-[#09090b] uppercase transition-transform duration-200 hover:scale-[1.03] hover:bg-[#d4ff00]"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </motion.header>
  )
}
