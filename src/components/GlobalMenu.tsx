import { useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'
import { getMysteryOfDay, MYSTERIES, MYSTERY_LABELS_EN, type Mystery, type MysteryId } from '../data/mystery'
import { OTRAS_ORACIONES } from '../data/otrasOraciones'
import { hasProgress, type Screen, type StandalonePrayerId } from '../screen'
import Chevron from './Chevron'
import ConfirmarCambio from './ConfirmarCambio'

export type MenuTab = 'ajustes' | 'oraciones'

type GlobalMenuProps = {
  open: boolean
  tab: MenuTab
  setTab: (tab: MenuTab) => void
  idioma: 'es' | 'en'
  setIdioma: Dispatch<SetStateAction<'es' | 'en'>>
  latinPrayers: boolean
  setLatinPrayers: Dispatch<SetStateAction<boolean>>
  textSize: number
  setTextSize: Dispatch<SetStateAction<number>>
  showMeditaciones: boolean
  setShowMeditaciones: Dispatch<SetStateAction<boolean>>
  setGlobalMenuOpen: Dispatch<SetStateAction<boolean>>
  mystery: Mystery
  setMystery: Dispatch<SetStateAction<Mystery>>
  setIsManuallySelected: Dispatch<SetStateAction<boolean>>
  screen: Screen
  navigate: (next: Screen) => void
  onSelectPrayer: (id: StandalonePrayerId) => void
  inicioTradicional: boolean
  setInicioTradicional: Dispatch<SetStateAction<boolean>>
  fatimaJaculatoria: boolean
  setFatimaJaculatoria: Dispatch<SetStateAction<boolean>>
  ofrecerLetanias: boolean
  setOfrecerLetanias: Dispatch<SetStateAction<boolean>>
  ofrecerPapa: boolean
  setOfrecerPapa: Dispatch<SetStateAction<boolean>>
}

// 0 = domingo, igual que Date.getDay().
const DIAS = {
  es: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
}
const GRUPOS: { id: MysteryId; dias: number[] }[] = [
  { id: 'gozosos', dias: [1, 6] },
  { id: 'dolorosos', dias: [2, 5] },
  { id: 'gloriosos', dias: [3, 0] },
  { id: 'luminosos', dias: [4] },
]

function Label({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`text-[13px] font-semibold uppercase tracking-[0.08em] text-[#7A5C22] ${className}`}>{children}</h2>
}

function Toggle({ label, hint, on, onToggle }: { label: string; hint?: string; on: boolean; onToggle: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onToggle} className="flex min-h-14 w-full items-center justify-between gap-3 py-2 text-left">
      <span>
        <span className="block text-[18px] leading-6">{label}</span>
        {hint ? <span className="block text-[15px] leading-5 text-[var(--rv-ink-muted)]">{hint}</span> : null}
      </span>
      <span className={'relative inline-flex h-7 w-12 flex-none items-center rounded-full transition-colors duration-200 ' + (on ? 'bg-[#b2985f]' : 'bg-[rgba(26,26,26,0.45)]')}>
        <span className={'inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ' + (on ? 'translate-x-6' : 'translate-x-1')} />
      </span>
    </button>
  )
}

// Menú global con dos pestañas (Ajustes y Otras Oraciones): pantalla completa en celular, popover en compu.
export default function GlobalMenu({
  open, tab, setTab,
  idioma, setIdioma,
  latinPrayers, setLatinPrayers,
  textSize, setTextSize,
  showMeditaciones, setShowMeditaciones,
  setGlobalMenuOpen,
  mystery, setMystery, setIsManuallySelected,
  screen, navigate, onSelectPrayer,
  inicioTradicional, setInicioTradicional,
  fatimaJaculatoria, setFatimaJaculatoria,
  ofrecerLetanias, setOfrecerLetanias,
  ofrecerPapa, setOfrecerPapa,
}: GlobalMenuProps) {
  // Lo elegido con un rezo empezado, a la espera de que la persona confirme el cambio.
  const [pendingChange, setPendingChange] = useState<{ apply: () => void } | null>(null)
  if (!open) return null
  const t = (es: string, en: string) => (idioma === 'en' ? en : es)
  const today = new Date()
  const todayId = getMysteryOfDay(today).id
  const [destacada, ...resto] = OTRAS_ORACIONES

  const close = () => {
    setPendingChange(null)
    setGlobalMenuOpen(false)
  }
  const change = (apply: () => void) => {
    const applyAndClose = () => { apply(); close() }
    if (hasProgress(screen)) setPendingChange({ apply: applyAndClose })
    else applyAndClose()
  }
  // Elegir lo que ya se está rezando no cambia nada: se vuelve al rezo.
  const goToPrayer = (prayerId: StandalonePrayerId) => {
    if (screen.kind === 'standalone' && screen.prayerId === prayerId) return close()
    change(() => onSelectPrayer(prayerId))
  }
  const pickMystery = (id: MysteryId) => {
    if (screen.kind === 'step' && mystery.id === id) return close()
    change(() => {
      setMystery(MYSTERIES[id])
      setIsManuallySelected(true)
      if (screen.kind !== 'splash') navigate({ kind: 'splash' })
    })
  }

  return (
    <>
      {pendingChange ? <ConfirmarCambio idioma={idioma} onStay={close} onLeave={pendingChange.apply} /> : null}
      {/* Desktop click-outside backdrop */}
      <div className="fixed inset-0 z-40 hidden md:block" onClick={() => setGlobalMenuOpen(false)} />
      <div className="fixed inset-0 z-50 flex flex-col bg-white md:inset-auto md:right-8 md:top-14 md:max-h-[calc(100vh-5rem)] md:w-[400px] md:overflow-hidden md:rounded-xl md:border md:border-[var(--rv-border)] md:shadow-2xl">
        <div className="flex flex-none items-end border-b border-[var(--rv-border)] pl-2 pr-2.5" style={{ paddingTop: 'calc(8px + env(safe-area-inset-top))' }}>
          {(['ajustes', 'oraciones'] as const).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              onClick={() => setTab(id)}
              className={'h-[52px] flex-1 border-b-[3px] text-[18px] font-semibold transition-colors ' + (tab === id ? 'border-[#b2985f] text-[#7A5C22]' : 'border-transparent text-[var(--rv-ink-muted)]')}
            >
              {id === 'ajustes' ? t('Ajustes', 'Settings') : t('Otras Oraciones', 'Other Prayers')}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setGlobalMenuOpen(false)}
            className="mb-1 ml-2 flex h-11 w-11 items-center justify-center text-[var(--rv-ink-muted)]"
            aria-label={t('Cerrar', 'Close')}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {tab === 'oraciones' ? (
          <div key="oraciones" className="flex-1 overflow-y-auto px-5 pb-8 pt-5">
            <button
              type="button"
              onClick={() => goToPrayer(destacada.id)}
              className="flex w-full items-center gap-3.5 rounded-2xl border border-[var(--rv-border)] p-3 pr-4 text-left shadow-sm hover:bg-[rgba(178,152,95,0.08)] active:bg-[rgba(178,152,95,0.15)]"
            >
              <img src={destacada.img} alt="" className="h-24 w-[84px] flex-none rounded-xl border border-[var(--rv-border)] object-cover object-top" draggable={false} />
              <span className="flex-1">
                <span className="block text-[22px] leading-7">{destacada[idioma].titulo}</span>
                <span className="block text-[17px] leading-6 text-[var(--rv-ink-muted)]">{destacada[idioma].subtitulo}</span>
              </span>
              <Chevron />
            </button>

            <Label className="mb-3 mt-6">{t('Rosario por misterios', 'Rosary by mysteries')}</Label>
            <div className="grid grid-cols-2 gap-2.5">
              {GRUPOS.map(({ id, dias }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={mystery.id === id}
                  onClick={() => pickMystery(id)}
                  className={'rounded-[14px] border px-3.5 py-3 text-left ' + (mystery.id === id ? 'border-[#b2985f] bg-[rgba(178,152,95,0.10)] ring-1 ring-[#b2985f]' : 'border-[var(--rv-border)] hover:bg-[rgba(178,152,95,0.08)]')}
                >
                  <span className="block text-[18px] leading-6">
                    {idioma === 'en' ? MYSTERY_LABELS_EN[id].replace(' Mysteries', '') : MYSTERIES[id].label.replace('Misterios ', '')}
                  </span>
                  <span className="block text-[15px] leading-5 text-[var(--rv-ink-muted)]">
                    {id === todayId ? `${t('Hoy', 'Today')} · ${DIAS[idioma][today.getDay()]}` : dias.map((d) => DIAS[idioma][d]).join(' · ')}
                  </span>
                </button>
              ))}
            </div>

            <Label className="mb-0.5 mt-6">{t('Más oraciones', 'More prayers')}</Label>
            {resto.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => goToPrayer(o.id)}
                className="flex min-h-14 w-full items-center justify-between border-b border-[var(--rv-border)] py-3 text-left text-[18px] hover:text-[#7A5C22]"
              >
                {o[idioma].nombre}
                <Chevron />
              </button>
            ))}
          </div>
        ) : (
          <div key="ajustes" className="flex-1 overflow-y-auto px-5 pb-8 pt-5">
            <Label>{t('Lectura', 'Reading')}</Label>
            <div className="flex h-14 items-center gap-3">
              <span aria-hidden="true" className="select-none text-[16px] font-medium">A</span>
              <input
                type="range"
                min={1}
                max={4}
                step={1}
                value={textSize}
                onChange={(e) => setTextSize(Number(e.target.value))}
                aria-label={t('Tamaño del texto', 'Text size')}
                className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-[rgba(26,26,26,0.15)] accent-[#b2985f]"
              />
              <span aria-hidden="true" className="select-none text-[26px] font-medium">A</span>
            </div>
            <div className="flex min-h-14 items-center justify-between border-t border-[var(--rv-border)]">
              <span className="text-[18px]">{t('Idioma', 'Language')}</span>
              <div className="flex gap-0.5 rounded-xl border border-[var(--rv-border)] p-[3px]">
                {([['es', 'Español'], ['en', 'English']] as const).map(([id, name]) => (
                  <button
                    key={id}
                    type="button"
                    lang={id}
                    aria-pressed={idioma === id}
                    onClick={() => setIdioma(id)}
                    className={'h-9 rounded-[9px] px-3.5 text-[16px] font-semibold ' + (idioma === id ? 'bg-[#7A5C22] text-white' : 'text-[var(--rv-ink-muted)]')}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-y border-[var(--rv-border)]">
              <Toggle label={t('Oraciones en latín', 'Latin prayers')} on={latinPrayers} onToggle={() => setLatinPrayers((v) => !v)} />
            </div>

            <Label className="mb-1 mt-5">{t('Tu Rosario', 'Your Rosary')}</Label>
            <Toggle label={t('Meditaciones', 'Meditations')} hint={t('Una reflexión en cada Ave María', 'A reflection with each Hail Mary')} on={showMeditaciones} onToggle={() => setShowMeditaciones((v) => !v)} />
            <Toggle label={t('Inicio tradicional', 'Traditional opening')} hint={t('Credo, Padre nuestro y tres Ave Marías', 'Creed, Our Father and three Hail Marys')} on={inicioTradicional} onToggle={() => setInicioTradicional((v) => !v)} />
            <Toggle label={t('Jaculatoria de Fátima', 'Fátima prayer')} hint={t('Después de cada Gloria', 'After each Glory Be')} on={fatimaJaculatoria} onToggle={() => setFatimaJaculatoria((v) => !v)} />
            <Toggle label={t('Ofrecer letanías', 'Offer the litany')} hint={t('Al terminar el Rosario', 'After the Rosary')} on={ofrecerLetanias} onToggle={() => setOfrecerLetanias((v) => !v)} />
            <Toggle label={t('Ofrecer oración por el Papa', 'Offer prayers for the Pope')} hint={t('Al terminar el Rosario', 'After the Rosary')} on={ofrecerPapa} onToggle={() => setOfrecerPapa((v) => !v)} />
          </div>
        )}
      </div>
    </>
  )
}
