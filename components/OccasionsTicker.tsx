'use client'

import { useEffect, useRef } from 'react'
import { OCCASION_ITEMS } from '@/lib/constants'

export function OccasionsTicker() {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (trackRef.current) {
      const original = trackRef.current.innerHTML
      trackRef.current.innerHTML = original + original
    }
  }, [])

  return (
    <div className="ticker-wrap" id="occasions" aria-label="Occasions we dress for">
      <div className="ticker-track" ref={trackRef} aria-hidden="true">
        {OCCASION_ITEMS.map((item) => (
          <div key={item} className="ticker-item">
            <span className="ticker-gem" />
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
