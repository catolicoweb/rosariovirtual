import { STEM_PATH } from '../data/rosePaths'
import { STEM_COLOR } from '../roseColors'
import Rose from './Rose'

/** Rosa con tallo del mensaje final. Al tocarla se repite la explosión de rosas. */
export default function FinalRose({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="cursor-pointer rounded-3xl px-4 transition-transform active:scale-95 motion-reduce:transition-none"
    >
      <svg width="92" height="158" viewBox="0 0 100 172" aria-hidden="true">
        <path d={STEM_PATH} fill={STEM_COLOR} />
        {/* La explosión sale del centro de la flor, no del tallo */}
        <g data-rose-origin>
          <Rose x={0} y={0} size={100} />
        </g>
      </svg>
    </button>
  )
}
