import type { Project } from '../data/portfolio'

interface ProjectArtworkProps {
  project: Project
  className?: string
}

export function ProjectArtwork({ project, className = '' }: ProjectArtworkProps) {
  const { visualTheme, accentColor, index, title } = project

  return (
    <div
      className={`relative overflow-hidden bg-[#111114] ${className}`}
      aria-label={`${title} visual preview`}
    >
      {/* Ambient gradient backdrop */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          background: `radial-gradient(circle at 28% 25%, ${accentColor}38, transparent 58%), radial-gradient(circle at 80% 80%, ${accentColor}1c, transparent 50%)`,
        }}
      />

      {/* Procedural SVG studio visual */}
      <svg
        viewBox="0 0 400 260"
        className="relative h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`dots-${project.id}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" fill="rgba(244,244,240,0.12)" />
          </pattern>
        </defs>
        <rect width="400" height="260" fill={`url(#dots-${project.id})`} />

        {visualTheme === 'mesh' && (
          <g>
            <path
              d="M20 190 C 90 120, 160 220, 230 130 C 290 60, 340 140, 385 70"
              stroke={accentColor}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M20 215 C 100 155, 175 235, 245 155 C 305 90, 345 160, 385 100"
              stroke="rgba(244,244,240,0.28)"
              strokeWidth="1.2"
            />
            <circle cx="230" cy="130" r="6" fill={accentColor} />
            <circle cx="230" cy="130" r="18" stroke={accentColor} strokeOpacity="0.35" />
            <rect x="34" y="34" width="140" height="58" rx="8" fill="#09090b" fillOpacity="0.82" stroke="rgba(244,244,240,0.16)" />
            <rect x="48" y="50" width="64" height="6" rx="3" fill={accentColor} />
            <rect x="48" y="66" width="108" height="4" rx="2" fill="rgba(244,244,240,0.25)" />
          </g>
        )}

        {visualTheme === 'grid' && (
          <g>
            <rect x="44" y="36" width="148" height="92" rx="10" fill="#09090b" fillOpacity="0.85" stroke="rgba(244,244,240,0.18)" />
            <rect x="208" y="36" width="148" height="92" rx="10" fill="#09090b" fillOpacity="0.65" stroke={accentColor} strokeOpacity="0.55" />
            <rect x="44" y="142" width="312" height="82" rx="10" fill="#09090b" fillOpacity="0.85" stroke="rgba(244,244,240,0.14)" />
            <path d="M68 188 L120 172 L172 196 L240 162 L328 176" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="240" cy="162" r="5" fill={accentColor} />
            <rect x="64" y="56" width="52" height="8" rx="4" fill={accentColor} />
            <rect x="64" y="76" width="96" height="5" rx="2.5" fill="rgba(244,244,240,0.25)" />
          </g>
        )}

        {visualTheme === 'orbit' && (
          <g>
            <circle cx="200" cy="130" r="88" stroke="rgba(244,244,240,0.14)" strokeDasharray="5 5" />
            <circle cx="200" cy="130" r="56" stroke={accentColor} strokeOpacity="0.6" strokeWidth="1.5" />
            <circle cx="200" cy="130" r="24" fill={accentColor} fillOpacity="0.2" stroke={accentColor} />
            <circle cx="256" cy="130" r="6" fill={accentColor} />
            <circle cx="138" cy="68" r="4" fill="#f4f4f0" />
            <line x1="112" y1="130" x2="288" y2="130" stroke="rgba(244,244,240,0.1)" />
          </g>
        )}

        {visualTheme === 'wave' && (
          <g>
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={46 + i * 64}
                y={60 + (i % 2) * 28}
                width="48"
                height={110 - (i % 3) * 18}
                rx="8"
                fill="#09090b"
                fillOpacity="0.8"
                stroke={i === 2 ? accentColor : 'rgba(244,244,240,0.16)'}
                strokeWidth={i === 2 ? '1.8' : '1'}
              />
            ))}
            <circle cx="198" cy="108" r="14" fill={accentColor} fillOpacity="0.25" stroke={accentColor} />
          </g>
        )}

        {visualTheme === 'prism' && (
          <g>
            <polygon
              points="200,34 316,204 84,204"
              fill="#09090b"
              fillOpacity="0.72"
              stroke={accentColor}
              strokeWidth="2"
            />
            <polygon
              points="200,72 276,184 124,184"
              fill={accentColor}
              fillOpacity="0.12"
              stroke="rgba(244,244,240,0.28)"
            />
            <line x1="40" y1="138" x2="152" y2="120" stroke="rgba(244,244,240,0.45)" strokeWidth="1.5" />
            <line x1="250" y1="120" x2="360" y2="96" stroke={accentColor} strokeWidth="2.5" />
            <line x1="250" y1="132" x2="360" y2="148" stroke="rgba(244,244,240,0.35)" strokeWidth="1.5" />
          </g>
        )}
      </svg>

      {/* Corner index badge */}
      <div className="absolute bottom-3 left-3 rounded-full border border-[#f4f4f0]/15 bg-[#09090b]/80 px-2.5 py-1 font-mono text-[10px] tracking-widest text-[#f4f4f0] uppercase backdrop-blur-xs">
        CASE {index}
      </div>
    </div>
  )
}
