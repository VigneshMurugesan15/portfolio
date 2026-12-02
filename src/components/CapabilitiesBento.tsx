import { motion } from 'framer-motion'
import { Cpu, Database, Layers, Server } from 'lucide-react'
import { CAPABILITIES } from '../data/portfolio'

const ICONS: Record<string, typeof Layers> = {
  frontend: Layers,
  backend: Server,
  databases: Database,
  ai: Cpu,
}

export function CapabilitiesBento() {
  return (
    <section id="capabilities" className="relative border-t border-[#f4f4f0]/10 py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs tracking-widest text-[#d4ff00] uppercase">
              02 / Technical Depth
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#f4f4f0] uppercase md:text-6xl">
              Full-stack{' '}
              <span className="font-serif font-normal italic text-[#f4f4f0]/80 lowercase">
                arsenal
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8b8b93] md:text-base">
            End-to-end ownership from pixel-accurate motion systems to fault-tolerant distributed backends.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = ICONS[cap.id] ?? Layers
            const colSpan = cap.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5'

            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`${colSpan} group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#f4f4f0]/12 bg-[#111114] p-7 transition-colors duration-300 hover:border-[#d4ff00]/45 md:p-9`}
              >
                {/* Hover ambient glow */}
                <div
                  className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-0 blur-[80px] transition-opacity duration-500 group-hover:opacity-25"
                  style={{ background: '#d4ff00' }}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-widest text-[#8b8b93] uppercase">
                      {cap.tag}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f4f4f0]/12 bg-[#09090b] text-[#d4ff00] transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#f4f4f0] md:text-3xl">
                    {cap.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#8b8b93] md:text-base">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#f4f4f0]/10 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {cap.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#f4f4f0]/10 bg-[#09090b] px-3 py-1 font-mono text-[11px] text-[#f4f4f0]/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-xs font-medium text-[#d4ff00]">
                    {cap.metric}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
