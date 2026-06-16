import Image from 'next/image'
import { whatsappUrl } from '@/lib/constants'

const WA_ICON = (
  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.118 1.532 5.849L.054 23.5l5.83-1.53A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.898 0-3.677-.51-5.215-1.4l-.374-.22-3.865 1.015.992-3.778-.242-.387A9.94 9.94 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
)

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <p className="hero-eyebrow">Kampala, Uganda &nbsp;·&nbsp; Premium Dress Rentals</p>
        <p className="hero-script">Dress to Impress.</p>
        <h1 className="hero-title">LISAH&apos;S</h1>
        <p className="hero-title-sub">Elegance Hub</p>

        <div className="hero-rule">
          <div className="hero-rule-line" />
          <div className="hero-rule-gem" />
          <div className="hero-rule-line r" />
        </div>

        <p className="hero-desc">
          Exquisite gowns for women and children, available for hire. For weddings, birthdays,
          photoshoots and every occasion that deserves to be unforgettable.
        </p>

        <div className="hero-ctas">
          <a
            href={whatsappUrl("Hi Lisah, I'd like to book a dress from your collection.")}
            className="btn-gold"
            target="_blank"
            rel="noopener noreferrer"
          >
            {WA_ICON}
            Book on WhatsApp
          </a>
          <a href="#collections" className="btn-ghost">
            Browse Collections
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <div className="stat-n">500+</div>
            <div className="stat-l">Dresses available</div>
          </div>
          <div>
            <div className="stat-n">100%</div>
            <div className="stat-l">Satisfied clients</div>
          </div>
          <div>
            <div className="stat-n">All Ages</div>
            <div className="stat-l">Women &amp; Children</div>
          </div>
        </div>
      </div>

      <div className="hero-right" aria-hidden="true">
        <div className="hero-bg-glow" />
        <div className="hero-bg-lines" />
        <div className="hero-ring" />

        <div className="hero-photo-wrap">
          <Image
            src="/images/blush-gown.png"
            alt="Model in blush feathered gown — Lisah's Elegance Hub Kampala Uganda"
            fill
            priority
            sizes="50vw"
            className="hero-photo"
            style={{ objectFit: 'cover', objectPosition: 'top center' }}
          />
          <div className="hero-photo-fade" />
        </div>

        <div className="scroll-hint">
          <div className="scroll-hint-line" />
          <p className="scroll-hint-text">Scroll</p>
        </div>
      </div>
    </section>
  )
}
