import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { faqs } from '../../data/site'
import { SectionIntro } from '../ui/SectionIntro'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const reduce = useReducedMotion()

  return (
    <section id="faq" className="scroll-mt-24 bg-chalk">
      <div className="mx-auto max-w-[1180px] px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionIntro
              title={<>Questions people ask first.</>}
              lead="If yours is not here, call us — we would rather answer it than have you guess."
            />
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-line">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index
                return (
                  <div key={faq.question} className="border-b border-line">
                    <h3>
                      <button
                        type="button"
                        id={`faq-button-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-6 py-5 text-left"
                      >
                        <span className="text-[1.05rem] font-medium text-pine">
                          {faq.question}
                        </span>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-pine/15 text-pine">
                          {isOpen ? (
                            <Minus size={16} aria-hidden="true" />
                          ) : (
                            <Plus size={16} aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          id={`faq-panel-${index}`}
                          role="region"
                          aria-labelledby={`faq-button-${index}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-12 text-[0.97rem] leading-relaxed text-muted">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
