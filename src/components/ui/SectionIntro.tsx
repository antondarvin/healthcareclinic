import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface SectionIntroProps {
  title: ReactNode
  lead?: ReactNode
  tone?: 'default' | 'light'
  className?: string
}

export function SectionIntro({
  title,
  lead,
  tone = 'default',
  className,
}: SectionIntroProps) {
  return (
    <div className={cn('max-w-3xl', className)}>
      <h2
        className={cn(
          'font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.06] tracking-[-0.015em] text-balance',
          tone === 'light' ? 'text-porcelain' : 'text-pine',
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            'mt-5 max-w-2xl text-lg leading-relaxed text-pretty',
            tone === 'light' ? 'text-enamel/85' : 'text-muted',
          )}
        >
          {lead}
        </p>
      )}
    </div>
  )
}
