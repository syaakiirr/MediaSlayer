/** Material Symbols glyph. New names must also be added to iconNames in __root.tsx. */
export function Icon({
  name,
  className = '',
}: {
  name: string
  className?: string
}) {
  return (
    <span aria-hidden="true" className={`icon ${className}`}>
      {name}
    </span>
  )
}
