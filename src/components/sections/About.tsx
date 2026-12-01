import { Check } from 'lucide-react'
import { images } from '../../data/images'
import { SectionIntro } from '../ui/SectionIntro'
import { TrayScene } from '../visuals/art/TrayScene'

const points = [
  'Treatment is planned around your life, budget and comfort — not sold as a package.',
  'Written estimates and a plain reason for every recommendation, before we begin.',
  'A small team, so you see familiar faces and a consistent standard of care.',
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-porcelain">
      <div className="mx-auto max-w-[1180px] px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionIntro
              title={<>A neighbourhood practice with a slower, more careful pace.</>}
              lead="Northwind began as a two-chair studio with a simple idea: dentistry should be explained, not performed on you."
            />
            <div className="mt-8 flex items-center gap-4 rounded-2xl bg-enamel/60 p-5">
              <span className="font-display text-4xl leading-none text-pine">18</span>
              <span className="text-sm leading-relaxed text-muted">
                years on the same street, looking after generations of the same families.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-8 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-enamel ring-1 ring-inset ring-pine/5">
              {images.about ? (
                <img
                  src={images.about}
                  alt="A dental instrument tray on a pale oak counter inside the clinic."
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label="A dental instrument tray on a pale oak counter inside the clinic."
                  className="h-full w-full"
                >
                  <TrayScene />
                </div>
              )}
            </div>
            <div className="max-w-xl space-y-5 text-[1.05rem] leading-relaxed text-pine/85">
              <p>
                Eighteen years on, we are still deliberately small. That means unhurried
                appointments, the same faces each visit, and enough time to answer the questions
                people are usually too polite to ask.
              </p>
              <p>
                We quote before we treat and tell you when the honest answer is to wait and watch.
                Most of our patients arrive nervous and leave with a plan they actually understand.
              </p>
            </div>
            <ul className="mt-8 space-y-4">
              {points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pine text-porcelain">
                    <Check size={14} aria-hidden="true" />
                  </span>
                  <span className="text-[0.98rem] leading-relaxed text-pine/85">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
