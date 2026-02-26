import Reveal from '../components/Reveal'

const links = [
  { label: 'LinkedIn', href: '#' },
  { label: 'Email', href: 'mailto:tuemail@dominio.com' },
  { label: 'WhatsApp', href: '#' },
  { label: 'Behance', href: '#' },
  { label: 'Drive', href: '#' },
  { label: 'Notion', href: '#' },
]

export default function Footer() {
  return (
    <footer className="layout pb-6 pt-4 md:pb-10">
      <Reveal className="panel border-black/20 px-4 py-5 md:px-8 md:py-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-wrap gap-3 md:gap-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[11px] font-semibold uppercase tracking-[0.15em] text-black/70 transition hover:text-signature"
              >
                {link.label}
              </a>
            ))}
          </div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-black/55">Latam / Remote · Trujillo, Perú</p>
        </div>
      </Reveal>
    </footer>
  )
}
