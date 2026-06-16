'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { whatsappUrl, DEFAULT_BOOKING_MSG } from '@/lib/constants'

const NAV_LINKS = [
  { href: '#collections', label: 'Collections' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#occasions', label: 'Occasions' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return
    e.preventDefault()
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <nav className={scrolled ? 'scrolled' : ''}>
        <Link href="/" className="nav-logo">
          Lisah&apos;s
          <span className="nav-logo-sub">Elegance Hub</span>
        </Link>

        <ul className="nav-links">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href} onClick={(e) => handleAnchor(e, href)}>{label}</a>
            </li>
          ))}
        </ul>

        <a
          href={whatsappUrl(DEFAULT_BOOKING_MSG)}
          className="nav-book"
          target="_blank"
          rel="noopener noreferrer"
        >
          Book Now
        </a>

        <button
          className="hamburger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`mobile-overlay${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
        {NAV_LINKS.map(({ href, label }) => (
          <a key={href} href={href} onClick={(e) => handleAnchor(e, href)}>
            {label}
          </a>
        ))}
        <a
          href={whatsappUrl(DEFAULT_BOOKING_MSG)}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--gold)' }}
          onClick={() => setMenuOpen(false)}
        >
          Book via WhatsApp
        </a>
      </div>
    </>
  )
}
