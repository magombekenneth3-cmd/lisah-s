import { whatsappUrl, PHONE_DISPLAY, PHONE_RAW, EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/constants'

const WA_MSG = "Hi Lisah, I'd like to book a dress from your collection."

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.06 1.18 2 2 0 012 .06h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.2 6.2l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
  </svg>
)

const WAIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" style={{ stroke: 'none' }}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.118 1.532 5.849L.054 23.5l5.83-1.53A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.898 0-3.677-.51-5.215-1.4l-.374-.22-3.865 1.015.992-3.778-.242-.387A9.94 9.94 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
)

const MailIcon = () => (
  <svg viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)

const InstaIcon = () => (
  <svg viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

const PinIcon = () => (
  <svg viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const BtnWAIcon = () => (
  <svg viewBox="0 0 24 24" fill="white" width="20" height="20">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.118 1.532 5.849L.054 23.5l5.83-1.53A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.898 0-3.677-.51-5.215-1.4l-.374-.22-3.865 1.015.992-3.778-.242-.387A9.94 9.94 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
)

export function Booking() {
  return (
    <section className="booking" id="contact" aria-label="Book a dress or contact us">
      <div className="reveal" style={{ position: 'relative', zIndex: 1 }}>
        <p className="sec-label" style={{ marginBottom: '0.6rem' }}>Get in Touch</p>
        <h2 className="sec-title">
          Your Dream Dress <em>Awaits</em>
        </h2>
        <p className="booking-script">Let&apos;s make it happen.</p>
        <p className="booking-desc">
          Reach out via WhatsApp to browse the full collection, confirm availability for your date,
          and reserve your perfect look. Based in Kampala — serving all of Uganda.
        </p>
      </div>

      <div className="contact-row reveal">
        <a href={`tel:${PHONE_RAW}`} className="contact-card">
          <PhoneIcon />
          {PHONE_DISPLAY}
        </a>

        <a
          href={whatsappUrl()}
          className="contact-card"
          target="_blank"
          rel="noopener noreferrer"
        >
          <WAIcon />
          WhatsApp Chat
        </a>

        <a href={`mailto:${EMAIL}`} className="contact-card">
          <MailIcon />
          {EMAIL}
        </a>

        <a
          href={INSTAGRAM_URL}
          className="contact-card"
          target="_blank"
          rel="noopener noreferrer"
        >
          <InstaIcon />
          @{INSTAGRAM_HANDLE}
        </a>

        <div className="contact-card" style={{ cursor: 'default' }}>
          <PinIcon />
          Kampala, Uganda
        </div>
      </div>

      <div className="booking-ctas reveal">
        <a
          href={whatsappUrl(WA_MSG)}
          className="btn-wa"
          target="_blank"
          rel="noopener noreferrer"
        >
          <BtnWAIcon />
          Book Your Dress Now
        </a>
        <a href={`tel:${PHONE_RAW}`} className="btn-ghost">
          Call {PHONE_DISPLAY}
        </a>
      </div>
    </section>
  )
}
