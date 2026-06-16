import { FEATURES, type Feature } from '@/lib/constants'

const ICONS: Record<Feature['icon'], JSX.Element> = {
  star: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 4L23.5 13.5H34L25.5 19.5L29 29L20 23L11 29L14.5 19.5L6 13.5H16.5L20 4Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  ),
  crown: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="14" r="7" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 16L8 36H32L28 16" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  ),
  sparkle: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 6L22 14L30 12L25 19L32 23L24 23L26 32L20 27L14 32L16 23L8 23L15 19L10 12L18 14L20 6Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  ),
  calendar: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="8" width="28" height="28" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6 16H34" stroke="currentColor" strokeWidth="1.4" />
      <path d="M14 6V10M26 6V10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M12 24L17 28L28 20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

const DELAYS = ['d1', 'd2', 'd3', 'd4']

export function Features() {
  return (
    <section className="sec sec-alt" id="about" aria-label="Why choose Lisah's Elegance Hub">
      <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <p className="sec-label" style={{ textAlign: 'center' }}>Why Lisah&apos;s</p>
        <h2 className="sec-title">More Than Just Dresses</h2>
        <p className="sec-desc" style={{ margin: '0 auto' }}>
          We create moments of elegance that last a lifetime. Every piece in our collection is
          handpicked and maintained to the highest standard.
        </p>
      </div>

      <div className="feat-grid">
        {FEATURES.map((feat, i) => (
          <div key={feat.name} className={`feat-item reveal ${DELAYS[i]}`}>
            <div className="feat-icon">{ICONS[feat.icon]}</div>
            <p className="feat-name">{feat.name}</p>
            <p className="feat-desc">{feat.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
