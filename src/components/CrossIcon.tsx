import cruzPng from '../assets/cruz.png'

type CrossIconProps = {
  glow: boolean
  size: 'large' | 'small' | 'medium'
}

export default function CrossIcon({ glow, size }: CrossIconProps) {
  const dims =
    size === 'large'
      ? { wrap: 'h-28', img: 'h-24' }
      : size === 'small'
        ? { wrap: 'h-12', img: 'h-10' }
        : { wrap: 'h-16', img: 'h-14' }

  return (
    <div
      className={
        `flex w-full items-center justify-center ${dims.wrap}` +
        (glow ? ' rv-cross-glow' : '')
      }
      aria-hidden="true"
    >
      <img
        src={cruzPng}
        alt=""
        className={`${dims.img} w-auto opacity-90`}
        draggable={false}
      />
    </div>
  )
}
