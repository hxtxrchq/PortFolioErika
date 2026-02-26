import Reveal from '../components/Reveal'
import DeckHeading from '../components/DeckHeading'
import { portfolioCases } from '../data/content'

const imageMap = {
  'case1.jpg': new URL('../assets/case1.jpg', import.meta.url).href,
  'case2.jpg': new URL('../assets/case2.jpg', import.meta.url).href,
  'case3.jpg': new URL('../assets/case3.jpg', import.meta.url).href,
}

export default function Portfolio() {
  return (
    <section id="portafolio" className="panel px-4 py-8 md:px-8 md:py-12">
      <Reveal>
        <DeckHeading number="06" eyebrow="Portafolio / Casos" title="Casos de éxito" />
      </Reveal>

      <div className="grid gap-5">
        {portfolioCases.map((item, index) => {
          const reversed = index % 2 !== 0
          return (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="grid gap-4 border border-black/20 bg-white p-4 md:grid-cols-12 md:p-5">
                <div className={`space-y-3 md:col-span-6 ${reversed ? 'md:order-2' : ''}`}>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-black/50">Case 0{index + 1}</p>
                  <h3 className="text-[clamp(1.35rem,2.5vw,2.1rem)] font-black uppercase leading-[0.92] tracking-[-0.03em]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-black/80">{item.problem}</p>
                  <p className="text-sm text-black/80">{item.strategy}</p>
                  <p className="text-sm font-semibold text-ink">{item.result}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-black/20 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-black/65"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`relative overflow-hidden md:col-span-6 ${reversed ? 'md:order-1' : ''}`}>
                  <img
                    src={imageMap[item.image]}
                    alt={item.title}
                    loading="lazy"
                    className="h-[250px] w-full object-cover md:h-[320px] md:translate-x-0 lg:h-[380px]"
                  />
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
