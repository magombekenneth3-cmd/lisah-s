'use client'

import { useState } from 'react'
import { FAQ_ITEMS, whatsappUrl, PHONE_DISPLAY, EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/constants'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  const answer = (text: string) =>
    text
      .replace(PHONE_DISPLAY, `<a href="https://wa.me/256777651645" target="_blank" rel="noopener noreferrer">${PHONE_DISPLAY}</a>`)
      .replace(EMAIL, `<a href="mailto:${EMAIL}">${EMAIL}</a>`)
      .replace(`@${INSTAGRAM_HANDLE}`, `<a href="${INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">@${INSTAGRAM_HANDLE}</a>`)

  return (
    <section
      className="sec sec-alt"
      id="faq"
      aria-label="Frequently asked questions about dress hire in Kampala"
      itemScope
      itemType="https://schema.org/FAQPage"
    >
      <div className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <p className="sec-label" style={{ textAlign: 'center' }}>Got Questions?</p>
        <h2 className="sec-title">
          Dress Hire in Kampala — <em>Answered</em>
        </h2>
        <p className="sec-desc" style={{ margin: '0 auto' }}>
          Everything you need to know about hiring a gown from Lisah&apos;s Elegance Hub in
          Kampala, Uganda.
        </p>
      </div>

      <div className="faq-list">
        {FAQ_ITEMS.map((item, i) => (
          <div
            key={i}
            className={`faq-item reveal${i % 2 === 1 ? ' d1' : ''}`}
            itemScope
            itemProp="mainEntity"
            itemType="https://schema.org/Question"
          >
            <button
              className="faq-q"
              aria-expanded={openIndex === i}
              onClick={() => toggle(i)}
            >
              <span itemProp="name">{item.question}</span>
              <span className="faq-icon" aria-hidden="true">+</span>
            </button>

            <div
              className={`faq-a${openIndex === i ? ' open' : ''}`}
              itemScope
              itemProp="acceptedAnswer"
              itemType="https://schema.org/Answer"
            >
              <p
                itemProp="text"
                dangerouslySetInnerHTML={{ __html: answer(item.answer) }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
