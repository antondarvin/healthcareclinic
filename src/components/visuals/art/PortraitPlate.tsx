import { cn } from '../../../lib/utils'

type Variant = 0 | 1 | 2

const palettes = [
  { top: '#EEF4EF', bottom: '#C7DACE', body: '#2C4E41', hair: '#17332A' },
  { top: '#F2F3EC', bottom: '#D3DBCF', body: '#37473A', hair: '#1E2A21' },
  { top: '#E9F0EF', bottom: '#BFD4D1', body: '#26473F', hair: '#12302A' },
]

/** Three soft silhouettes, differing only by hair shape so they read as distinct. */
const hair: Record<Variant, string> = {
  0: 'M400 202c104 0 172 76 172 180 0 44 6 84 26 118-34 12-58-20-62-64-30 34-74 52-136 52s-106-18-136-52c-4 44-28 76-62 64 20-34 26-74 26-118 0-104 68-180 172-180Z',
  1: 'M400 206c96 0 158 68 158 166 0 30-4 56-12 78-18-58-52-92-146-92-90 0-128 34-146 92-8-22-12-48-12-78 0-98 62-166 158-166Z',
  2: 'M400 198c106 0 176 78 176 186 0 62-8 124 4 216h-58c10-76 6-124 6-172-32 32-74 48-128 48s-96-16-128-48c0 48-4 96 6 172h-58c12-92 4-154 4-216 0-108 70-186 176-186Z',
}

/**
 * Arch-framed portrait plate. Deliberately abstract so it can never be mistaken
 * for a real, identifiable clinician — replace with licensed photography at launch.
 */
export function PortraitPlate({
  variant,
  className,
}: {
  variant: Variant
  className?: string
}) {
  const p = palettes[variant]
  const id = `plate-${variant}`

  return (
    <svg
      viewBox="0 0 800 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn('h-full w-full', className)}
    >
      <defs>
        <linearGradient id={`${id}-wash`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.top} />
          <stop offset="1" stopColor={p.bottom} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.34" r="0.62">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.75" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="800" height="1000" fill={`url(#${id}-wash)`} />
      <rect width="800" height="1000" fill={`url(#${id}-glow)`} />

      {/* Shoulders and neck. */}
      <path
        d="M104 1000C104 812 248 724 400 724s296 88 296 276Z"
        fill={p.body}
        opacity={0.24}
      />
      <rect x="352" y="512" width="96" height="236" rx="42" fill={p.body} opacity={0.24} />

      {/* Hair, then head over it. */}
      <path d={hair[variant]} fill={p.hair} opacity={0.4} />
      <ellipse cx="400" cy="400" rx="132" ry="158" fill={p.body} opacity={0.26} />

      {/* Quiet contour to keep the silhouette from flattening. */}
      <path
        d="M104 1000C104 812 248 724 400 724s296 88 296 276"
        fill="none"
        stroke={p.hair}
        strokeOpacity={0.1}
        strokeWidth={2}
      />

      <path
        d="M60 1000V380a340 340 0 0 1 680 0v620"
        fill="none"
        stroke="#17332A"
        strokeOpacity={0.06}
        strokeWidth={2}
      />
    </svg>
  )
}
