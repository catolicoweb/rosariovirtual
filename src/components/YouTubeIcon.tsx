// Ícono de YouTube. Las normas de la marca piden no cambiarle los colores.
export default function YouTubeIcon({ width = 23 }: { width?: number }) {
  return (
    <svg aria-hidden="true" width={width} height={width * 0.7} viewBox="0 0 28 20" className="flex-none">
      <rect width="28" height="20" rx="5.5" fill="#FF0033" />
      <path d="M11.2 5.7v8.6l7.4-4.3z" fill="#fff" />
    </svg>
  )
}
