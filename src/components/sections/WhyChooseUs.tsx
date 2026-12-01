import { advantages } from '../../data/site'
import { SectionIntro } from '../ui/SectionIntro'

export function WhyChooseUs() {
  return (
    <section id="why" className="scroll-mt-24 bg-pine text-porcelain">
      <div className="mx-auto max-w-[1180px] px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionIntro
              tone="light"
              title={<>Why patients stay with us.</>}
              lead="No pressure, no upselling, and no surprise bill at the end. Just a plan you understood before we started."
            />
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {advantages.map(({ title, description, icon: Icon }) => (
                <li key={title} className="flex gap-5 py-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-porcelain">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-porcelain">{title}</h3>
                    <p className="mt-2 text-[0.97rem] leading-relaxed text-enamel/80">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
