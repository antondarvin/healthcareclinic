import { services } from '../../data/site'
import { SectionIntro } from '../ui/SectionIntro'

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-chalk">
      <div className="mx-auto max-w-[1180px] px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <SectionIntro
          title={<>Treatments, explained before anything begins.</>}
          lead="Six core areas of care. If something is not on this list, ask us — we will tell you honestly whether we are the right people to help."
        />

        <div className="mt-12 grid gap-x-12 border-t border-line sm:grid-cols-2">
          {services.map(({ title, description, icon: Icon }) => (
            <div key={title} className="group flex gap-5 border-b border-line py-7">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-enamel text-pine transition-colors duration-200 group-hover:bg-pine group-hover:text-porcelain">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl text-pine">{title}</h3>
                <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
