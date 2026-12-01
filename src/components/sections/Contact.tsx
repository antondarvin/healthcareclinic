import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { clinic } from '../../data/site'
import { SectionIntro } from '../ui/SectionIntro'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-porcelain">
      <div className="mx-auto max-w-[1180px] px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionIntro
              title={<>Come and see us.</>}
              lead="We are a short walk from the tram, with step-free access and parking behind the building."
            />

            <div className="mt-9 grid gap-7 sm:grid-cols-2">
              <div className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gum-deep" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-pine">Address</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {clinic.addressLines[0]}
                    <br />
                    {clinic.addressLines[1]}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-gum-deep" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-pine">Phone</h3>
                  <p className="mt-1 text-sm text-muted">
                    <a href={clinic.phoneHref} className="transition-colors hover:text-pine">
                      {clinic.phone}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-gum-deep" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-pine">Email</h3>
                  <p className="mt-1 text-sm text-muted">
                    <a
                      href={`mailto:${clinic.email}`}
                      className="transition-colors hover:text-pine"
                    >
                      {clinic.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-gum-deep" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-pine">Opening hours</h3>
                  <ul className="mt-1 space-y-1 text-sm text-muted">
                    {clinic.hours.map((entry) => (
                      <li key={entry.day} className="flex justify-between gap-4">
                        <span>{entry.day}</span>
                        <span className="text-pine/80">{entry.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[340px] overflow-hidden rounded-3xl bg-enamel ring-1 ring-inset ring-pine/5">
            <div
              className="absolute inset-0 opacity-40"
              aria-hidden="true"
              style={{
                backgroundImage:
                  'linear-gradient(#17332A22 1px, transparent 1px), linear-gradient(90deg, #17332A22 1px, transparent 1px)',
                backgroundSize: '44px 44px',
              }}
            />
            <div
              className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-t-[999px] rounded-b-2xl border-2 border-pine/25"
              aria-hidden="true"
            />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[85%]">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-pine text-porcelain shadow-lg">
                <MapPin size={18} aria-hidden="true" />
              </span>
            </div>
            <span className="absolute bottom-4 left-4 rounded-full bg-chalk/90 px-3 py-1.5 text-xs font-medium text-pine backdrop-blur-sm">
              Map placeholder — embed a live map at launch
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
