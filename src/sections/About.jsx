import DeckHeading from '../components/DeckHeading'
import Reveal from '../components/Reveal'
import { aboutBlocks } from '../data/content'

export default function About() {
  return (
    <section id="sobre-mi" className="panel px-4 py-8 md:px-8 md:py-12">
      <Reveal>
        <DeckHeading number="01" eyebrow="Perfil estratégico" title="Sobre mí" />
      </Reveal>

      <div className="grid gap-4 md:grid-cols-12">
        <Reveal className="md:col-span-3">
          <div className="h-full border border-black/20 p-4 md:p-6">
            <p className="text-[3.7rem] font-black leading-none text-signature">01</p>
            <div className="my-3 h-px w-full bg-black/20"></div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-black/60">Consultoría Senior</p>
            <p className="mt-2 text-xs leading-relaxed text-black/70">Estrategia comercial, data y ejecución para crecimiento sostenible.</p>
          </div>
        </Reveal>

        <div className="grid gap-4 md:col-span-9 md:grid-cols-3">
          {aboutBlocks.map((block, index) => (
            <Reveal key={block} delay={index * 0.06} className="editorial-card flex items-start gap-3">
              <span className="mt-1 text-xs font-bold text-signature">0{index + 1}</span>
              <p className="text-sm leading-relaxed text-black/82">{block}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
