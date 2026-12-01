import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { clinic, navLinks } from '../../data/site'
import { ButtonLink } from '../ui/Button'
import { Logo } from '../ui/Logo'
import { cn } from '../../lib/utils'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()
  const pendingHref = useRef<string | null>(null)

  /**
   * Closing the menu re-renders the header, and that cancels a scroll started in
   * the same tick. So remember where we are going and scroll once the menu has
   * finished closing, when nothing is left to interrupt it.
   */
  const closeMenuAndScroll = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector<HTMLElement>(href)
    if (!target) return

    event.preventDefault()
    window.history.pushState(null, '', href)

    if (!open) {
      target.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
      return
    }

    pendingHref.current = href
    setOpen(false)
  }

  const scrollToPendingSection = () => {
    const href = pendingHref.current
    pendingHref.current = null
    if (!href) return

    document
      .querySelector<HTMLElement>(href)
      ?.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-colors duration-300',
        scrolled
          ? 'border-b border-line bg-porcelain/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-6 px-6 sm:px-8 lg:h-20 lg:px-10">
        <a href="#top" className="rounded-md" aria-label={`${clinic.name} — back to top`}>
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-pine"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="#book">Book an appointment</ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-pine/15 text-pine transition-colors hover:bg-pine/[0.05] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence onExitComplete={scrollToPendingSection}>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full overflow-hidden border-y border-line bg-porcelain shadow-[0_24px_48px_-32px_rgba(23,51,42,0.45)] lg:hidden"
          >
            <nav
              aria-label="Mobile"
              className="mx-auto flex max-w-[1180px] flex-col gap-1 px-6 py-4 sm:px-8"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => closeMenuAndScroll(event, link.href)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-pine hover:bg-pine/[0.05]"
                >
                  {link.label}
                </a>
              ))}
              <ButtonLink
                href="#book"
                className="mt-2"
                onClick={(event) => closeMenuAndScroll(event, '#book')}
              >
                Book an appointment
              </ButtonLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
