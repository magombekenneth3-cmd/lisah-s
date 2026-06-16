import { whatsappUrl, PHONE_DISPLAY, PHONE_RAW, EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/constants'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      role="contentinfo"
      itemScope
      itemType="https://schema.org/LocalBusiness"
    >
      <div className="foot-grid">
        <div>
          <p className="foot-brand" itemProp="name">Lisah&apos;s</p>
          <p className="foot-brand-tag">Elegance Hub &nbsp;·&nbsp; Kampala</p>
          <p className="foot-about" itemProp="description">
            Kampala&apos;s premier destination for premium dress hire. Luxury gowns for women and
            children — for every celebration, every memory, every you.
          </p>
        </div>

        <div>
          <p className="foot-col-title">Collections</p>
          <ul className="foot-links">
            <li><a href="#collections">Women&apos;s Gowns</a></li>
            <li><a href="#collections">Girls&apos; Dresses</a></li>
            <li><a href="#collections">Toddler Collection</a></li>
            <li><a href="#gallery">Full Gallery</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>

        <div>
          <p className="foot-col-title">Contact</p>
          <ul className="foot-links">
            <li>
              <a
                href={whatsappUrl("Hi Lisah, I'd like to book a dress.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Booking
              </a>
            </li>
            <li>
              <a href={`tel:${PHONE_RAW}`} itemProp="telephone">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} itemProp="email">
                {EMAIL}
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                itemProp="sameAs"
              >
                @{INSTAGRAM_HANDLE}
              </a>
            </li>
            <li>
              <span
                itemProp="address"
                itemScope
                itemType="https://schema.org/PostalAddress"
              >
                <span itemProp="addressLocality">Kampala</span>,{' '}
                <span itemProp="addressCountry">Uganda</span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="foot-bottom">
        <p className="foot-copy">
          &copy; {year} Lisah&apos;s Elegance Hub. All rights reserved.
        </p>

        <address
          className="foot-nap"
          itemProp="address"
          itemScope
          itemType="https://schema.org/PostalAddress"
          style={{ fontStyle: 'normal' }}
        >
          <span style={{ display: 'none' }} itemProp="name">Lisah&apos;s Elegance Hub</span>
          <span itemProp="addressLocality">Kampala</span>,{' '}
          <span itemProp="addressCountry">Uganda</span>
          {' '}·{' '}
          <a href={`tel:${PHONE_RAW}`} itemProp="telephone">
            {PHONE_DISPLAY}
          </a>
        </address>

        <p className="foot-script">Luxury you can wear.</p>
      </div>
    </footer>
  )
}
