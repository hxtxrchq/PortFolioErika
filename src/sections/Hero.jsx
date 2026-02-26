import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import { heroContent } from '../data/content'
import heroImage from '../assets/hero.jpg'

export default function Hero() {
  return (
    <section id="inicio" className="panel overflow-hidden">
      <div className="grid md:min-h-[calc(100svh-6.5rem)] md:grid-cols-[0.86fr_1.14fr]">
        <Reveal className="relative border-b border-black/20 p-3 md:border-b-0 md:border-r md:p-4" y={18}>
          <p className="absolute left-4 top-4 z-20 bg-black px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white">
            Erika · Consultoría Gerencial + Voz en Off
          </p>
          <div className="relative overflow-hidden">
            <img
              src={heroImage}
              alt="Retrato editorial"
              loading="eager"
              className="h-[300px] w-full object-cover object-center sm:h-[360px] md:h-full md:min-h-[540px]"
            />
            
          </div>
        </Reveal>

        <Reveal className="flex flex-col justify-between gap-6 p-4 sm:p-5 md:gap-7 md:p-8 lg:p-9" delay={0.08}>
          <div className="grid gap-3 md:gap-4">
            <p className="micro-tag">Erika / Strategy Portfolio</p>
            <h1 className="heading-display hero-title text-[clamp(1.45rem,4.2vw,4.2rem)] leading-[0.9] md:max-w-[22ch] lg:max-w-[20ch]">
              {heroContent.title} <span className="signature-dot ml-2 align-middle" aria-hidden="true"></span>
            </h1>
            <p className="max-w-2xl text-[14px] leading-relaxed text-black/78 md:text-[15px]">{heroContent.subtitle}</p>
            <div className="flex flex-wrap items-center gap-4">
              <motion.a href="#contacto" whileHover={{ y: -2 }} className="btn-primary">
                <span>Agendar consultoría</span>
              </motion.a>
              <motion.a href="#portafolio" whileHover={{ y: -2 }} className="btn-secondary">
                Ver portafolio
              </motion.a>
            </div>
          </div>

          <div className="grid gap-2 border-t border-black/20 pt-3 sm:grid-cols-3 md:pt-4">
            {heroContent.meta.map((item) => (
              <div key={item.label}>
                <p className="text-[10px] uppercase tracking-[0.18em] text-black/55">{item.label}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-black/88">{item.value}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
