import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import DeckHeading from '../components/DeckHeading'
import Reveal from '../components/Reveal'
import { methodSteps } from '../data/content'

export default function Method() {
  const [openStep, setOpenStep] = useState(1)

  return (
    <section id="metodologia" className="panel px-4 py-8 md:px-8 md:py-12">
      <Reveal>
        <DeckHeading number="05" eyebrow="Metodología" title="Cómo trabajo" />
      </Reveal>

      <div className="grid gap-3">
        {methodSteps.map((step, index) => {
          const isOpen = openStep === step.id
          return (
            <Reveal key={step.id} delay={index * 0.05}>
              <article className="border border-black/20 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenStep(isOpen ? 0 : step.id)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signature"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-[2rem] font-black leading-none text-signature md:text-[3.2rem]">0{step.id}</span>
                    <h3 className="text-xl font-black uppercase tracking-[-0.03em]">{step.title}</h3>
                  </div>
                  <span className="text-xl text-black/60">{isOpen ? '−' : '+'}</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-black/20 px-4 py-4 text-sm leading-relaxed text-black/78 md:max-w-3xl">{step.description}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
