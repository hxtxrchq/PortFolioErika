import DeckHeading from '../components/DeckHeading'
import Reveal from '../components/Reveal'
import { experienceBullets, experienceMetrics } from '../data/content'

const logos = ['Brand 01', 'Brand 02', 'Brand 03', 'Brand 04', 'Brand 05']

export default function Experience() {
  return (
    <section id="logros" className="panel px-4 py-8 md:px-8 md:py-12">
      <Reveal>
        <DeckHeading number="04" eyebrow="Experiencia & Logros" title="Tablero de métricas" />
      </Reveal>

      <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="grid gap-3 sm:grid-cols-3">
          {experienceMetrics.map((metric, index) => (
            <div key={metric.label} className="editorial-card flex min-h-36 flex-col justify-between">
              <p className="text-[3rem] font-black leading-none text-signature md:text-[4rem]">{metric.value}</p>
              <p className="text-xs uppercase tracking-[0.14em] text-black/70">{metric.label}</p>
              <p className="text-[10px] text-black/45">0{index + 1}</p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.08} className="editorial-card">
          <ul className="grid gap-2 text-sm text-black/78">
            {experienceBullets.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-signature">●</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className="mt-4 border border-black/20 p-4 md:mt-5 md:p-5" delay={0.1}>
        <p className="text-[10px] uppercase tracking-[0.2em] text-black/55">Marcas / Industrias con las que he trabajado</p>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
          {logos.map((logo) => (
            <div key={logo} className="border border-black/20 bg-paper px-3 py-4 text-center text-[10px] uppercase tracking-[0.15em] text-black/50">
              {logo}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
