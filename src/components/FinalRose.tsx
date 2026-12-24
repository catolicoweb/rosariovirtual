import Rose from './Rose'

/** Rosa del mensaje final. Al tocarla se repite la explosión de rosas. */
export default function FinalRose({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      data-rose-origin
      className="flex h-28 w-28 cursor-pointer items-center justify-center rounded-full border-2 border-[#8a6d2f] transition-transform active:scale-95 motion-reduce:transition-none"
    >
      <Rose size={76} />
    </button>
  )
}
