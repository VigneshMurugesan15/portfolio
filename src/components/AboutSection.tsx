import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { CERTIFICATIONS, EDUCATION, PROFILE } from '../data/portfolio'

export function AboutSection() {
  return (
    <section id="about" className="relative border-t border-[#f4f4f0]/10 py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left column: Editorial statement + Certifications + Hobbies */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs tracking-widest text-[#d4ff00] uppercase">
              03 / Education &amp; Credentials
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#f4f4f0] uppercase md:text-5xl">
              Craft meets{' '}
              <span className="font-serif font-normal italic text-[#f4f4f0]/80 lowercase">
                curiosity
              </span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#8b8b93] md:text-lg">
              I focus on writing clean, maintainable code across the stack—from responsive React interfaces and Firebase real-time apps to Node.js REST APIs and MySQL/MongoDB data models.
            </p>

            {/* Certifications */}
            <div className="mt-10 border-t border-[#f4f4f0]/10 pt-8">
              <h3 className="flex items-center gap-2 font-mono text-xs tracking-widest text-[#d4ff00] uppercase">
                <Award className="h-3.5 w-3.5" />
                Certifications
              </h3>
              <ul className="mt-4 space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex items-baseline justify-between gap-4 border-b border-[#f4f4f0]/8 pb-2.5 text-sm"
                  >
                    <span className="text-[#f4f4f0]">{cert.title}</span>
                    <span className="shrink-0 font-mono text-xs text-[#8b8b93]">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hobbies */}
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="mr-2 font-mono text-xs tracking-widest text-[#8b8b93] uppercase">
                Interests:
              </span>
              {PROFILE.hobbies.map((hobby) => (
                <span
                  key={hobby}
                  className="rounded-full border border-[#f4f4f0]/12 bg-[#111114] px-3 py-1 font-mono text-xs text-[#f4f4f0]/85"
                >
                  {hobby}
                </span>
              ))}
            </div>
          </div>

          {/* Right column: Education Timeline */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#f4f4f0]/10 border-y border-[#f4f4f0]/10">
              {EDUCATION.map((item, idx) => (
                <motion.div
                  key={item.degree}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group py-7 transition-colors hover:bg-[#111114]/50 md:px-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#8b8b93]">
                    <span className="text-[#d4ff00]">{item.period}</span>
                    <span className="rounded-full border border-[#f4f4f0]/15 px-2.5 py-0.5 text-[#f4f4f0]">
                      {item.score}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#f4f4f0] md:text-2xl">
                      {item.degree}
                    </h3>
                  </div>
                  <p className="mt-1 font-serif text-lg italic text-[#f4f4f0]/75">
                    {item.institution}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#8b8b93] md:text-base">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
