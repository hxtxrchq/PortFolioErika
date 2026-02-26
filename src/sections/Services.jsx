import { motion } from 'framer-motion'
import DeckHeading from '../components/DeckHeading'
import Reveal from '../components/Reveal'
import { services } from '../data/content'

export default function Services() {
  return (
    <section id="servicios" className="panel px-4 py-8 md:px-8 md:py-12">
      <Reveal>
        <DeckHeading number="02" eyebrow="Qué hago" title="Capacidades" />
      </Reveal>

      <div className="grid gap-4 md:grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={service.title} delay={index * 0.07}>
            <motion.article whileHover={{ y: -3 }} className="editorial-card group h-full">
              <p className="text-[10px] uppercase tracking-[0.2em] text-black/55">Capability 0{index + 1}</p>
              <h3 className="mt-2 text-2xl font-black uppercase leading-[0.92] tracking-[-0.03em]">{service.title}</h3>
              <ul className="mt-5 grid gap-2 border-t border-black/15 pt-4 text-sm text-black/75">
                {service.details.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-signature">●</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contacto"
                className="mt-6 inline-flex text-[11px] font-semibold uppercase tracking-[0.16em] text-black/80 after:mt-1 after:block after:h-px after:w-0 after:bg-signature after:transition-all after:duration-300 group-hover:after:w-full"
              >
                View details
              </a>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
