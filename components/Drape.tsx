interface DrapeProps {
  variant: 'light' | 'dark'
  flipped?: boolean
}

export function Drape({ variant, flipped = false }: DrapeProps) {
  return (
    <div
      className={`drape drape-${variant}`}
      style={flipped ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    />
  )
}
