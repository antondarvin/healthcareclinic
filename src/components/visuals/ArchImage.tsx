import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface ArchImageProps {
  src?: string
  alt: string
  className?: string
  imgClassName?: string
  priority?: boolean
  /** Illustration shown when no photograph is supplied. */
  fallback?: ReactNode
}

/**
 * Photo inside the clinic's arch frame. When no photograph is present it renders
 * the supplied illustration instead, so the layout never shows a broken image.
 */
export function ArchImage({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
  fallback,
}: ArchImageProps) {
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-enamel ring-1 ring-inset ring-pine/5',
        className,
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          className={cn('h-full w-full object-cover', imgClassName)}
        />
      ) : (
        <div role="img" aria-label={alt} className="h-full w-full">
          {fallback ?? (
            <div className="h-full w-full bg-gradient-to-b from-enamel via-porcelain to-enamel-strong/70" />
          )}
        </div>
      )}
    </div>
  )
}
