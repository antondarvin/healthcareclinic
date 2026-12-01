import { trustStats } from '../../data/site'

export function TrustStrip() {
  return (
    <section aria-label="The clinic at a glance" className="bg-pine text-porcelain">
      <div className="mx-auto max-w-[1180px] px-6 py-12 sm:px-8 lg:px-10 lg:py-14">
        <dl className="grid grid-cols-2 gap-y-10 md:grid-cols-4 md:divide-x md:divide-white/10">
          {trustStats.map((stat) => (
            <div key={stat.label} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-[clamp(2.4rem,4vw,3.2rem)] leading-none">
                  {stat.value}
                </span>
                <span className="mt-3 block max-w-[16rem] text-sm leading-relaxed text-enamel/80">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
