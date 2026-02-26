import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'

export default function FinalCTA() {
  return (
    <section id="contacto" className="overflow-hidden border border-black/20 bg-white">
      <Reveal className="grid md:grid-cols-[1.15fr_0.85fr]">
        <div className="bg-signature p-6 text-white md:p-10">
          <p className="micro-tag text-white/80 before:bg-white">Final slide</p>
          <h2 className="heading-display mt-4 text-[clamp(1.95rem,4.8vw,4.9rem)] text-white">
            ¿Buscas escalar tu negocio con estrategia y data?
          </h2>
          <p className="mt-4 max-w-xl text-sm text-white/85 md:text-base">Agenda una sesión o solicita una propuesta personalizada.</p>
        </div>

        <div className="flex flex-col justify-center gap-3 border-t border-black/20 p-6 md:border-l md:border-t-0 md:p-10">
          <motion.a href="#" whileHover={{ y: -2 }} className="btn-primary self-start">
            <span>Agendar llamada</span>
          </motion.a>
          <motion.a href="#" whileHover={{ y: -2 }} className="btn-secondary self-start">
            Descargar portafolio PDF
          </motion.a>
          <p className="pt-5 text-[11px] uppercase tracking-[0.16em] text-black/55">Latam / Remote · Trujillo, Perú</p>
        </div>
      </Reveal>
    </section>
  )
}
