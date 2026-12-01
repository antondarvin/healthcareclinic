import { Quote } from 'lucide-react'
import { testimonials } from '../../data/site'
import { SectionIntro } from '../ui/SectionIntro'

export function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-24 bg-enamel/40">
      <div className="mx-auto max-w-[1180px] px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <SectionIntro
          title={<>What patients tell us afterwards.</>}
          lead="The comments we hear most often are about being listened to, and leaving without a surprise on the bill."
        />

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.quote} className="border-l border-pine/15 pl-6">
              <Quote size={24} className="text-gum" aria-hidden="true" />
              <blockquote className="mt-4 text-[1.05rem] leading-relaxed text-pine/85">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold text-pine">{testimonial.name}</span>
                <span className="block text-muted">{testimonial.context}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-10 text-sm text-muted">
          Reviews are illustrative placeholders — replace with verified, consented patient
          feedback before launch.
        </p>
      </div>
    </section>
  )
}
