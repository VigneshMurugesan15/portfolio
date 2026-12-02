import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const CURRENT_YEAR = new Date().getFullYear()

export function ContactFooter() {
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSubmitted(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <footer id="contact" className="relative border-t border-[#f4f4f0]/12 bg-[#09090b] pt-24 pb-12 md:pt-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left: Oversized CTA */}
          <div className="lg:col-span-7">
            <span className="font-mono text-xs tracking-widest text-[#d4ff00] uppercase">
              04 / Initiate Contact
            </span>
            <h2 className="mt-4 font-display text-5xl leading-[0.94] font-extrabold tracking-tight text-[#f4f4f0] uppercase md:text-7xl">
              Let&rsquo;s build{' '}
              <span className="font-serif font-normal italic text-[#d4ff00] lowercase">
                something
              </span>
              <br />
              remarkable.
            </h2>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor={copied ? 'COPIED!' : 'COPY EMAIL'}
                className="group inline-flex items-center gap-3 rounded-full border border-[#f4f4f0]/20 bg-[#111114] px-6 py-4 font-mono text-sm text-[#f4f4f0] transition-all hover:border-[#d4ff00] hover:text-[#d4ff00]"
              >
                <span>{PROFILE.email}</span>
                {copied ? (
                  <Check className="h-4 w-4 text-[#d4ff00]" />
                ) : (
                  <Copy className="h-4 w-4 text-[#8b8b93] transition-colors group-hover:text-[#d4ff00]" />
                )}
              </button>

              {copied && (
                <span className="font-mono text-xs text-[#d4ff00]">
                  Copied to clipboard!
                </span>
              )}

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#f4f4f0]/15 bg-[#111114] px-5 py-4 font-mono text-sm text-[#8b8b93] transition-colors hover:border-[#f4f4f0]/40 hover:text-[#f4f4f0]"
              >
                <span>{PROFILE.phone}</span>
              </a>
            </div>
          </div>

          {/* Right: Quick Inquiry Form */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#f4f4f0]/12 bg-[#111114] p-6 md:p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#d4ff00] text-[#09090b]">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#f4f4f0]">
                    Inquiry received
                  </h3>
                  <p className="mt-2 text-sm text-[#8b8b93]">
                    Thanks for reaching out. Expect a reply within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 font-mono text-xs tracking-wider text-[#d4ff00] uppercase underline underline-offset-4"
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] tracking-wider text-[#8b8b93] uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="mt-1.5 w-full rounded-lg border border-[#f4f4f0]/12 bg-[#09090b] px-4 py-3 text-sm text-[#f4f4f0] placeholder-[#8b8b93]/50 outline-none transition-colors focus:border-[#d4ff00]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] tracking-wider text-[#8b8b93] uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="mt-1.5 w-full rounded-lg border border-[#f4f4f0]/12 bg-[#09090b] px-4 py-3 text-sm text-[#f4f4f0] placeholder-[#8b8b93]/50 outline-none transition-colors focus:border-[#d4ff00]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] tracking-wider text-[#8b8b93] uppercase"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your product, timeline, and goals..."
                      className="mt-1.5 w-full resize-none rounded-lg border border-[#f4f4f0]/12 bg-[#09090b] px-4 py-3 text-sm text-[#f4f4f0] placeholder-[#8b8b93]/50 outline-none transition-colors focus:border-[#d4ff00]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d4ff00] px-6 py-3.5 font-mono text-xs font-medium tracking-wider text-[#09090b] uppercase transition-transform hover:scale-[1.01]"
                  >
                    <span>Send Inquiry</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-[#f4f4f0]/10 pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#8b8b93]">
            © {CURRENT_YEAR} {PROFILE.name}. Engineered with React, Vite &amp; Framer Motion.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[#8b8b93] uppercase transition-colors hover:text-[#d4ff00]"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
