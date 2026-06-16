import Image from 'next/image'
import { COLLECTIONS } from '@/lib/constants'
import { whatsappUrl } from '@/lib/constants'
import { WomenGownSvg, GirlsGownSvg, ToddlerDressSvg } from './CollectionSvgs'

const FALLBACK_SVGS = {
  women: <WomenGownSvg />,
  girls: <GirlsGownSvg />,
  toddlers: <ToddlerDressSvg />,
}

const REVEAL_DELAYS = ['', 'd1', 'd2']

export function Collections() {
  return (
    <section className="sec sec-alt" id="collections" aria-label="Dress hire collections">
      <div className="reveal">
        <p className="sec-label">Our Collections</p>
        <h2 className="sec-title">
          Dressed for <em>Every</em> Moment
        </h2>
        <p className="sec-desc">
          From floor-length gowns that command a room to whimsical princess dresses that light up a
          little girl&apos;s eyes — we have the perfect look waiting for you.
        </p>
      </div>

      <div className="coll-grid">
        {COLLECTIONS.map((col, i) => (
          <div key={col.id} className={`coll-card ${col.cardClass} reveal ${REVEAL_DELAYS[i]}`}>

            <div className="coll-img-wrap">
              <Image
                src={col.image}
                alt={col.imageAlt}
                fill
                sizes="(max-width: 1100px) 100vw, 33vw"
                className="coll-img"
                style={{ objectFit: 'cover', objectPosition: col.objectPosition }}
              />
            </div>

            <div className="coll-overlay" />

            <div className="coll-content">
              <p className="coll-cat">{col.category}</p>
              <h3 className="coll-name">{col.name}</h3>
              <p className="coll-sub">{col.description}</p>
              <a
                href={whatsappUrl(col.whatsappMsg)}
                className="coll-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Collection <span className="coll-arr">→</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
