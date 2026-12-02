'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

export function PixelNavigation() {
  const pathname = usePathname()
  // The header already tracked the initial document load.
  const previous = useRef(pathname)
  useEffect(() => {
    if (pathname === previous.current) return
    previous.current = pathname
    const pixel = (window as Window & { fbq?: (command: 'track', event: 'PageView') => void }).fbq
    pixel?.('track', 'PageView')
  }, [pathname])
  return null
}
