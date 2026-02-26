import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Reveal from '../components/Reveal'

const tracks = [
  {
    id: 1,
    name: 'Institucional',
    tone: 'Autoridad',
    use: 'Presentaciones ejecutivas, brand videos',
    duration: '0:30',
    mood: 'Sólida, clara y de confianza.',
  },
  {
    id: 2,
    name: 'Comercial',
    tone: 'Energético',
    use: 'Campañas, reels, ads digitales',
    duration: '0:15',
    mood: 'Directa, con ritmo y fuerza persuasiva.',
  },
  {
    id: 3,
    name: 'Narración',
    tone: 'Cercano',
    use: 'Documentales de marca, storytelling',
    duration: '0:45',
    mood: 'Humana, cálida y evocadora.',
  },
  {
    id: 4,
    name: 'Reel Ejecutivo',
    tone: 'Profesional',
    use: 'Demo showreel, portafolio corporativo',
    duration: '1:00',
    mood: 'Precisa, elegante y contundente.',
  },
]

// Alturas relativas de las barras (0-1), simula onda de voz
const BAR_HEIGHTS = [
  0.35,0.6,0.45,0.85,0.5,0.7,0.4,0.95,0.55,0.75,
  0.45,0.88,0.6,0.5,0.8,0.4,0.65,0.9,0.5,0.7,
  0.45,0.6,0.35,0.75,0.5,0.85,0.4,0.6,0.5,0.4,
]
const BAR_COUNT = BAR_HEIGHTS.length

function Waveform({ active }) {
  // Cuántas barras están "iluminadas" (0 → BAR_COUNT)
  const [filled, setFilled] = useState(0)

  useEffect(() => {
    if (!active) { setFilled(0); return }
    const TOTAL = 2600 // ms
    const interval = TOTAL / BAR_COUNT
    let count = 0
    const timer = setInterval(() => {
      count++
      setFilled(count)
      if (count >= BAR_COUNT) count = 0 // loop
    }, interval)
    return () => clearInterval(timer)
  }, [active])

  return (
    <div className="mt-5 flex items-end gap-[3px] pb-1" style={{ height: 24 }}>
      {BAR_HEIGHTS.map((h, i) => (
        <motion.span
          key={i}
          style={{ height: `${h * 100}%` }}
          animate={{
            backgroundColor:
              i < filled
                ? 'rgb(228 87 46)' // signature
                : 'rgba(255,255,255,0.2)',
            scaleY: active && i < filled ? [1, 1.15, 1] : 1,
          }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="w-[3px] rounded-full"
        />
      ))}
    </div>
  )
}

export default function Voice() {
  const [activeId, setActiveId] = useState(1)
  const [playing, setPlaying] = useState(false)
  const activeTrack = tracks.find((t) => t.id === activeId)

  const handleTrackClick = (id) => {
    if (id !== activeId) {
      setActiveId(id)
      setPlaying(false)
    }
  }

  const handlePlay = (e, id) => {
    e.stopPropagation()
    if (id !== activeId) {
      setActiveId(id)
      setPlaying(true)
    } else {
      setPlaying((v) => !v)
    }
  }

  return (
    <section id="voz" className="overflow-hidden border border-black/20 bg-ink text-white">
      <div className="grid md:grid-cols-[1fr_1px_1fr]">

        {/* ── IZQUIERDA ── */}
        <Reveal className="flex flex-col p-6 md:p-10">
          <div className="my-auto flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-signature" />
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/50">Diferenciador · Voz en off</p>
            </div>

            <h2 className="font-black normal-case text-[clamp(1.6rem,2.8vw,3rem)] leading-[0.92] tracking-ultra text-white" style={{ textWrap: 'balance' }}>
              Voz estratégica<br />
              para marcas que<br />
              comunican con<br />
              autoridad<span className="ml-2 inline-block h-3 w-3 rounded-full bg-signature align-middle" />
            </h2>

            <p className="max-w-sm text-[14px] leading-relaxed text-white/65">
              Cada demo está diseñada para un contexto específico.
              Alineada al tono de marca, posicionamiento y objetivo comercial.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.a href="#contacto" whileHover={{ y: -2 }} className="btn-primary border-white bg-white text-ink">
                <span>Escuchar demo reel</span>
              </motion.a>
              <motion.a href="#contacto" whileHover={{ y: -2 }} className="btn-secondary text-white after:bg-white">
                Solicitar cotización
              </motion.a>
            </div>
          </div>
        </Reveal>

        {/* ── DIVISOR vertical ── */}
        <div className="hidden bg-white/8 md:block" />

        {/* ── DERECHA: track list + mood panel ── */}
        <Reveal className="flex flex-col border-t border-white/10 md:border-t-0" delay={0.1}>

          <div className="divide-y divide-white/8">
            {tracks.map((track) => {
              const isActive = activeId === track.id
              return (
                <div
                  key={track.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleTrackClick(track.id)}
                  onKeyDown={(e) => e.key === 'Enter' && handleTrackClick(track.id)}
                  className={`group relative cursor-pointer px-5 py-4 transition-colors duration-200 outline-none focus-visible:ring-1 focus-visible:ring-signature ${
                    isActive ? 'bg-white/5' : 'hover:bg-white/4'
                  }`}
                >
                  <AnimatePresence>
                    {isActive && (
                      <motion.span
                        layoutId="voiceActiveDot"
                        className="absolute left-0 top-1/2 w-[3px] h-8 -translate-y-1/2 rounded-r bg-signature"
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        exit={{ scaleY: 0 }}
                      />
                    )}
                  </AnimatePresence>

                  <div className="flex items-center justify-between gap-3 pl-1">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className={`text-[10px] font-bold tracking-[0.2em] ${
                          isActive ? 'text-signature' : 'text-white/35'
                        }`}>0{track.id}</span>
                        <span className={`text-[13px] font-bold uppercase tracking-[0.05em] transition ${
                          isActive ? 'text-white' : 'text-white/60 group-hover:text-white/80'
                        }`}>
                          {track.name}
                        </span>
                      </div>
                      <p className={`mt-[3px] text-[11px] transition ${
                        isActive ? 'text-white/55' : 'text-white/30'
                      }`}>
                        Tono: {track.tone} &nbsp;·&nbsp; {track.duration}
                      </p>
                    </div>

                    <motion.button
                      type="button"
                      onClick={(e) => handlePlay(e, track.id)}
                      whileTap={{ scale: 0.88 }}
                      aria-label={isActive && playing ? 'Pausar' : 'Reproducir'}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[9px] transition-all duration-200 ${
                        isActive && playing
                          ? 'border-signature bg-signature text-white'
                          : 'border-white/20 text-white/45 hover:border-white/50 hover:text-white'
                      }`}
                    >
                      {isActive && playing ? '■' : '▶'}
                    </motion.button>
                  </div>

                  {isActive && <Waveform active={playing} />}
                </div>
              )
            })}
          </div>

          <div className="mt-auto border-t border-white/8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-3 divide-x divide-white/8"
              >
                <div className="px-4 py-4">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">Tono</p>
                  <p className="mt-1 text-sm font-bold text-white">{activeTrack.tone}</p>
                </div>
                <div className="px-4 py-4">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">Uso</p>
                  <p className="mt-1 text-[11px] leading-snug text-white/70">{activeTrack.use}</p>
                </div>
                <div className="px-4 py-4">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">Estilo</p>
                  <p className="mt-1 text-[11px] italic leading-snug text-white/65">{activeTrack.mood}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </Reveal>
      </div>
    </section>
  )
}