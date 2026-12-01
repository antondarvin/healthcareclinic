import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../../lib/utils'

/**
 * Editorial illustration of the treatment studio, drawn in the clinic palette.
 * Rendered when no photograph is supplied, so the hero always has a composed
 * image rather than an empty frame. Drop a photo into src/assets/images/hero
 * and the real photograph takes over automatically.
 */
export function StudioScene({ className }: { className?: string }) {
  const reduce = useReducedMotion()

  return (
    <svg
      viewBox="0 0 800 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn('h-full w-full', className)}
    >
      <defs>
        <linearGradient id="studio-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F8F9F5" />
          <stop offset="0.55" stopColor="#EDF1EA" />
          <stop offset="1" stopColor="#DCE7DF" />
        </linearGradient>
        <linearGradient id="studio-arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E6EFE7" />
          <stop offset="1" stopColor="#CDDDD2" />
        </linearGradient>
        <linearGradient id="studio-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EAE2D4" />
          <stop offset="1" stopColor="#DCD2C0" />
        </linearGradient>
        <linearGradient id="studio-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="studio-chair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#335848" />
          <stop offset="1" stopColor="#1B3A2F" />
        </linearGradient>
        <radialGradient id="studio-vignette" cx="0.5" cy="0.42" r="0.8">
          <stop offset="0.5" stopColor="#17332A" stopOpacity="0" />
          <stop offset="1" stopColor="#17332A" stopOpacity="0.12" />
        </radialGradient>
      </defs>

      <rect width="800" height="1000" fill="url(#studio-wall)" />

      {/* Arched alcove — the brand motif, built into the architecture. */}
      <path
        d="M150 1000 V430 A250 250 0 0 1 650 430 V1000 Z"
        fill="url(#studio-arch)"
      />
      <motion.path
        d="M196 1000 V430 A204 204 0 0 1 604 430 V1000"
        fill="none"
        stroke="#17332A"
        strokeOpacity={0.14}
        strokeWidth={2.5}
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0, opacity: 0 }}
        animate={reduce ? undefined : { pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Morning light falling across the back wall. */}
      <path d="M120 0 H400 L250 1000 H0 Z" fill="url(#studio-beam)" opacity={0.55} />

      {/* Floor plane. */}
      <rect y="792" width="800" height="208" fill="url(#studio-floor)" />
      <rect y="788" width="800" height="6" fill="#FFFFFF" opacity={0.5} />

      {/* Plant. */}
      <g fill="#3E6153">
        <path d="M130 762 Q92 660 96 545 Q120 650 130 762 Z" opacity={0.62} />
        <path d="M130 762 Q186 668 176 578 Q152 668 130 762 Z" opacity={0.78} />
        <path d="M130 762 Q78 700 58 636 Q100 702 130 762 Z" opacity={0.5} />
        <path d="M130 762 Q178 706 200 652 Q168 712 130 762 Z" opacity={0.7} />
      </g>
      <path
        d="M88 758 h84 l-8 78 q-2 16 -18 16 h-32 q-16 0 -18 -16 Z"
        fill="#EDE8DB"
        stroke="#17332A"
        strokeOpacity={0.08}
        strokeWidth={2}
      />

      {/* Chair. */}
      <ellipse cx="520" cy="910" rx="180" ry="20" fill="#17332A" opacity={0.09} />
      <g transform="rotate(-9 470 730)">
        <rect x="392" y="606" width="156" height="222" rx="74" fill="url(#studio-chair)" />
      </g>
      <rect x="392" y="798" width="300" height="66" rx="33" fill="url(#studio-chair)" />
      <rect x="470" y="860" width="46" height="36" rx="12" fill="#2A4A3E" />
      <rect x="428" y="892" width="130" height="14" rx="7" fill="#2A4A3E" opacity={0.85} />

      <rect width="800" height="1000" fill="url(#studio-vignette)" />
    </svg>
  )
}
