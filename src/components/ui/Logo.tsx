import { cn } from '../../lib/utils'

interface LogoProps {
  tone?: 'dark' | 'light'
  className?: string
}

export function Logo({ tone = 'dark', className }: LogoProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5',
        tone === 'light' ? 'text-porcelain' : 'text-pine',
        className,
      )}
    >
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M5 26V14a11 11 0 0 1 22 0v12"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="16" cy="14" r="2.6" fill="#D98C93" />
      </svg>
      <span className="font-display text-[1.35rem] leading-none tracking-[-0.01em]">
        Northwind
      </span>
    </span>
  )
}
