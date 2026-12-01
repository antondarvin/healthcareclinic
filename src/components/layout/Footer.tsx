import { Mail, MapPin, Phone } from 'lucide-react'
import { clinic, navLinks, services } from '../../data/site'
import { Logo } from '../ui/Logo'

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7h2.4l.4-2.8h-2.8V9.3c0-.8.2-1.4 1.4-1.4h1.5V5.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8.1V14h2.4v7h3Z" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M6.5 8.5H3.7V21h2.8V8.5ZM5.1 3.2a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM21 13.6c0-3-1.6-4.4-3.7-4.4-1.7 0-2.5.9-2.9 1.6V8.5h-2.8V21h2.8v-6.7c0-1.8.6-2.6 1.9-2.6 1.2 0 1.8.8 1.8 2.6V21H21v-7.4Z" />
    </svg>
  )
}

const socials = [
  { Icon: InstagramIcon, label: 'Instagram', href: '#' },
  { Icon: FacebookIcon, label: 'Facebook', href: '#' },
  { Icon: LinkedinIcon, label: 'LinkedIn', href: '#' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-pine text-porcelain">
      <div className="mx-auto max-w-[1180px] px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-enamel/80">
              A calm, unhurried dental studio. Preventive, restorative and cosmetic care built
              around how you feel about the dentist.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-enamel transition-colors hover:bg-white/10"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-sans text-sm font-semibold text-porcelain">Explore</h3>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-enamel/80 transition-colors hover:text-porcelain"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-sm font-semibold text-porcelain">Treatments</h3>
            <ul className="mt-4 space-y-3">
              {services.slice(0, 5).map((service) => (
                <li key={service.title}>
                  <a
                    href="#services"
                    className="text-sm text-enamel/80 transition-colors hover:text-porcelain"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-sm font-semibold text-porcelain">Visit us</h3>
            <ul className="mt-4 space-y-3 text-sm text-enamel/80">
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  {clinic.addressLines[0]}
                  <br />
                  {clinic.addressLines[1]}
                </span>
              </li>
              <li>
                <a
                  href={clinic.phoneHref}
                  className="flex gap-3 transition-colors hover:text-porcelain"
                >
                  <Phone size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {clinic.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${clinic.email}`}
                  className="flex gap-3 transition-colors hover:text-porcelain"
                >
                  <Mail size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {clinic.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-enamel/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {clinic.name}. All rights reserved.
          </p>
          <p className="max-w-md sm:text-right">
            Demonstration site — names, reviews and clinic details are placeholders, not medical
            advice.
          </p>
        </div>
      </div>
    </footer>
  )
}
