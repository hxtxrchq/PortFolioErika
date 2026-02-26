import DeckHeading from '../components/DeckHeading'
import Reveal from '../components/Reveal'
import { testimonials } from '../data/content'

export default function Testimonials() {
  return (
    <section id="testimonios" className="panel px-4 py-8 md:px-8 md:py-12">
      <Reveal>
        <DeckHeading number="07" eyebrow="Testimonios" title="Lo que dicen" />
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2">
        {testimonials.map((quote, index) => (
          <Reveal key={quote} delay={index * 0.08}>
            <blockquote className="editorial-card h-full text-[clamp(1.2rem,2.8vw,2.2rem)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              {quote}
            </blockquote>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
