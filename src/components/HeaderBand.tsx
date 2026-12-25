type Props = {
  left: string
  right?: string
  idioma: 'es' | 'en'
  onMenu: () => void
  className?: string
}

// Banda superior de las pantallas de rezo en celular: dónde vas, cuánto falta y
// el menú. Su fondo cubre también la safe area del iPhone.
export default function HeaderBand({ left, right, idioma, onMenu, className = '' }: Props) {
  return (
    <div
      className={`flex items-center gap-2 bg-[#EAE4D5] pl-5 pr-2 text-[15px] text-[#4A443B] ${className}`}
      style={{ paddingTop: 'calc(2px + env(safe-area-inset-top))', paddingBottom: '2px' }}
    >
      <span className="flex-1">{left}</span>
      {right ? <span>{right}</span> : null}
      <button
        type="button"
        onClick={onMenu}
        aria-label={idioma === 'en' ? 'Menu' : 'Menú'}
        className="flex h-11 w-11 flex-none items-center justify-center"
      >
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}
