import { doctors } from '../../data/site'
import { images } from '../../data/images'
import { SectionIntro } from '../ui/SectionIntro'
import { ArchImage } from '../visuals/ArchImage'
import { PortraitPlate } from '../visuals/art/PortraitPlate'

const portraits = [images.doctor1, images.doctor2, images.doctor3]
const variants = [0, 1, 2] as const

export function Doctors() {
  return (
    <section id="doctors" className="scroll-mt-24 bg-porcelain">
      <div className="mx-auto max-w-[1180px] px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <SectionIntro
          title={<>The people you will actually see.</>}
          lead="A small team, so you get continuity rather than a different face each visit."
        />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor, index) => (
            <article key={doctor.name} className="flex flex-col">
              <ArchImage
                src={portraits[index]}
                alt={`Illustrated portrait placeholder for ${doctor.name}`}
                className="aspect-[4/5]"
                fallback={<PortraitPlate variant={variants[index] ?? 0} />}
              />
              <h3 className="mt-5 font-display text-xl text-pine">{doctor.name}</h3>
              <p className="mt-1 text-sm font-medium text-gum-ink">{doctor.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{doctor.note}</p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted">
          Profiles and portraits are illustrative placeholders — replace with verified names,
          qualifications and photography.
        </p>
      </div>
    </section>
  )
}
