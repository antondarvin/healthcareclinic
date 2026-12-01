import { motion, useReducedMotion } from 'framer-motion'
import { Clock } from 'lucide-react'
import { clinic } from '../../data/site'
import { images } from '../../data/images'
import { ButtonLink } from '../ui/Button'
import { ArchImage } from '../visuals/ArchImage'
import { StudioScene } from '../visuals/art/StudioScene'
import { heroStagger, rise, softFade } from '../../lib/motion'

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1180px] px-6 pb-16 pt-10 sm:px-8 lg:px-10 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <motion.div variants={heroStagger} initial={reduce ? false : 'hidden'} animate="show">
            <motion.h1
              variants={rise}
              className="font-display text-[clamp(2.7rem,6vw,4.9rem)] leading-[1.02] tracking-[-0.02em] text-balance"
            >
              Careful dentistry, without the dread.
            </motion.h1>
            <motion.p
              variants={rise}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty"
            >
              Preventive, restorative, and cosmetic care in a quiet, unhurried studio — built
              around how you actually feel about the dentist.
            </motion.p>
            <motion.div variants={rise} className="mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href="#book" size="lg">
                Book an appointment
              </ButtonLink>
              <ButtonLink href="#services" variant="outline" size="lg">
                Explore treatments
              </ButtonLink>
            </motion.div>
            <motion.div
              variants={rise}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gum" aria-hidden="true" />
                Same-day emergency slots
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-enamel-strong" aria-hidden="true" />
                Most insurance accepted
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            variants={softFade}
            initial={reduce ? false : 'hidden'}
            animate="show"
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <ArchImage
              src={images.hero}
              alt="Sunlit dental studio interior with a sage-green chair beneath an arched alcove."
              priority
              className="aspect-[4/5]"
              fallback={<StudioScene />}
            />
            <div className="absolute -left-3 bottom-8 flex items-center gap-3 rounded-2xl bg-chalk/95 px-4 py-3 shadow-[0_10px_40px_-18px_rgba(23,51,42,0.45)] ring-1 ring-pine/5 backdrop-blur sm:-left-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-enamel text-pine">
                <Clock size={16} aria-hidden="true" />
              </span>
              <span className="text-sm">
                <span className="block font-semibold text-pine">{clinic.openNote}</span>
                <span className="block text-xs text-muted">
                  Walk-ins for emergencies when we can
                </span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
