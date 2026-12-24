import { useEffect } from 'react'

type ConfirmarCambioProps = {
  idioma: 'es' | 'en'
  onStay: () => void
  onLeave: () => void
}

// Aviso antes de dejar un rezo empezado: el progreso no se guarda en ningún lado.
export default function ConfirmarCambio({ idioma, onStay, onLeave }: ConfirmarCambioProps) {
  const t = (es: string, en: string) => (idioma === 'en' ? en : es)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onStay() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onStay])

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(26,26,26,0.45)] p-5" onClick={onStay}>
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="cambio-titulo"
        aria-describedby="cambio-texto"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[360px] rounded-2xl bg-[var(--rv-paper)] p-6 text-center shadow-2xl"
      >
        <h2 id="cambio-titulo" className="text-[24px] font-medium leading-8">{t('¿Cambiar de oración?', 'Switch prayers?')}</h2>
        <p id="cambio-texto" className="mt-2 text-[18px] leading-6 text-[var(--rv-ink-muted)]">
          {t('Vas a salir de la que estás rezando y no se guarda por dónde ibas.', "You'll leave the one you're praying, and your place won't be saved.")}
        </p>
        <button type="button" autoFocus onClick={onStay} className="mt-5 min-h-[52px] w-full rounded-xl bg-[#8a6d2f] px-5 text-[18px] font-semibold text-white">
          {t('Seguir rezando', 'Keep praying')}
        </button>
        <button type="button" onClick={onLeave} className="mt-2.5 min-h-[52px] w-full rounded-xl border border-[var(--rv-border)] px-5 text-[18px]">
          {t('Cambiar', 'Switch')}
        </button>
      </div>
    </div>
  )
}
