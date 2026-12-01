import { cn } from '../../../lib/utils'

/**
 * Still life of an instrument tray on the oak counter — the quiet detail image
 * used beside the About copy when no photograph is available.
 */
export function TrayScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 625"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn('h-full w-full', className)}
    >
      <defs>
        <linearGradient id="tray-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F8F9F5" />
          <stop offset="1" stopColor="#E7EDE6" />
        </linearGradient>
        <linearGradient id="tray-oak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EAE2D3" />
          <stop offset="1" stopColor="#D8CDB9" />
        </linearGradient>
        <linearGradient id="tray-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="tray-steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B9C7BD" />
          <stop offset="1" stopColor="#93A69A" />
        </linearGradient>
      </defs>

      <rect width="1000" height="625" fill="url(#tray-wall)" />

      {/* Window light. */}
      <path d="M0 0 H470 L320 625 H0 Z" fill="url(#tray-beam)" opacity={0.7} />

      {/* Oak counter. */}
      <rect y="470" width="1000" height="155" fill="url(#tray-oak)" />
      <rect y="470" width="1000" height="4" fill="#FFFFFF" opacity={0.55} />
      <rect x="648" y="474" width="2" height="151" fill="#17332A" opacity={0.06} />

      {/* Tray. */}
      <ellipse cx="430" cy="482" rx="300" ry="24" fill="#17332A" opacity={0.1} />
      <rect
        x="150"
        y="330"
        width="560"
        height="146"
        rx="24"
        fill="#F4F7F1"
        stroke="#17332A"
        strokeOpacity={0.09}
        strokeWidth={2}
      />
      <rect
        x="166"
        y="346"
        width="528"
        height="114"
        rx="16"
        fill="none"
        stroke="#17332A"
        strokeOpacity={0.05}
        strokeWidth={2}
      />

      {/* Probe. */}
      <rect x="186" y="356" width="164" height="9" rx="4.5" fill="url(#tray-steel)" />
      <path
        d="M350 360 q 26 0 30 -22"
        fill="none"
        stroke="#93A69A"
        strokeWidth={4}
        strokeLinecap="round"
      />

      {/* Mirror. */}
      <rect x="186" y="400" width="182" height="10" rx="5" fill="url(#tray-steel)" />
      <circle cx="388" cy="405" r="17" fill="#DCE7DF" stroke="#93A69A" strokeWidth={2.5} />

      {/* Scaler. */}
      <rect x="186" y="438" width="196" height="9" rx="4.5" fill="url(#tray-steel)" />
      <path
        d="M382 442 q 18 0 24 -12"
        fill="none"
        stroke="#93A69A"
        strokeWidth={3.5}
        strokeLinecap="round"
      />

      {/* Gauze square. */}
      <rect
        x="470"
        y="352"
        width="118"
        height="96"
        rx="10"
        fill="#FFFFFF"
        opacity={0.92}
        stroke="#17332A"
        strokeOpacity={0.06}
        strokeWidth={2}
      />
      <path d="M478 388 H580 M478 412 H580" stroke="#17332A" strokeOpacity={0.07} strokeWidth={2} />

      {/* Small dish. */}
      <ellipse cx="632" cy="422" rx="30" ry="12" fill="#E7EFE7" stroke="#17332A" strokeOpacity={0.07} strokeWidth={2} />

      {/* Folded linen. */}
      <rect x="742" y="402" width="238" height="68" rx="12" fill="#FFFFFF" opacity={0.96} />
      <rect x="756" y="382" width="210" height="28" rx="10" fill="#FBFCF8" stroke="#17332A" strokeOpacity={0.06} strokeWidth={2} />
      <path d="M742 436 H980" stroke="#17332A" strokeOpacity={0.06} strokeWidth={2} />

      {/* Bowl at the left edge. */}
      <path d="M34 424 a 52 26 0 0 0 104 0 Z" fill="#E3EDE4" stroke="#17332A" strokeOpacity={0.07} strokeWidth={2} />
      <ellipse cx="86" cy="424" rx="52" ry="14" fill="#F2F6F0" stroke="#17332A" strokeOpacity={0.07} strokeWidth={2} />
    </svg>
  )
}
