export default function DeckHeading({ number, title, eyebrow }) {
  return (
    <div className="mb-6 border-b border-black/20 pb-4 md:mb-8 md:pb-5">
      <p className="micro-tag mb-3">{eyebrow}</p>
      <div className="flex items-end justify-between gap-4">
        <h2 className="heading-display max-w-3xl text-[clamp(1.9rem,4.6vw,4rem)] leading-[0.88]">{title}</h2>
        <span className="hidden text-[clamp(2.7rem,8vw,6.3rem)] font-black leading-none text-signature/95 md:block">{number}</span>
      </div>
    </div>
  )
}
