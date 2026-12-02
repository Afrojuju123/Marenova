'use client'

import { useEffect, useRef, useState } from 'react'

const cookieName = 'marenova_tracking_v1'
type Choice = 'allow' | 'decline'
function readChoice(): Choice | null {
  const cookies = document.cookie.split('; ')
  if (cookies.includes(`${cookieName}=allow`)) return 'allow'
  return cookies.includes(`${cookieName}=decline`) ? 'decline' : null
}

export function TrackingPreferences() {
  const [open, setOpen] = useState(false)
  const [choice, setChoice] = useState<Choice | null>(null)
  const [message, setMessage] = useState('')
  const launcher = useRef<HTMLButtonElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const sync = () => {
      const saved = readChoice()
      setChoice(saved)
      const pixel = (window as Window & { fbq?: (action: string, value: string) => void }).fbq
      if (pixel && saved !== 'allow') {
        pixel('consent', 'revoke')
        window.location.reload()
      }
    }
    sync()
    setOpen(!readChoice())
    const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(cookieName) : null
    if (channel) channel.onmessage = sync
    window.addEventListener('focus', sync)
    window.addEventListener('pageshow', sync)
    return () => {
      channel?.close()
      window.removeEventListener('focus', sync)
      window.removeEventListener('pageshow', sync)
    }
  }, [])

  function save(next: Choice) {
    const secure = location.protocol === 'https:' ? '; Secure; SameSite=None; Partitioned' : '; SameSite=Lax'
    document.cookie = `${cookieName}=${next}; Path=/; Max-Age=15552000${secure}`
    if (next === 'decline') {
      const pixel = (window as Window & { fbq?: (action: string, value: string) => void }).fbq
      pixel?.('consent', 'revoke')
    }
    if (readChoice() !== next) {
      setMessage('Your browser could not save this choice. Check your cookie settings.')
      return
    }
    if (typeof BroadcastChannel !== 'undefined') {
      const channel = new BroadcastChannel(cookieName)
      channel.postMessage('changed')
      channel.close()
    }
    setChoice(next)
    setOpen(false)
    if (next !== choice && (next === 'allow' || choice === 'allow')) {
      // Reload to start the pixel only with saved consent, or fully unload it after withdrawal.
      window.location.reload()
    }
  }

  const actionClass = 'min-h-11 rounded-lg border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-muted focus-visible:outline-2'
  return <>
    <button ref={launcher} type="button" aria-expanded={open} onClick={() => { setOpen(true); requestAnimationFrame(() => heading.current?.focus()) }} className="inline-flex min-h-11 items-center text-base font-medium text-muted-foreground underline-offset-4 hover:text-primary hover:underline">Tracking preferences</button>
    {open && <section aria-labelledby="tracking-title" className="fixed inset-x-0 bottom-0 z-40 max-h-[60dvh] overflow-auto border-t border-border bg-background shadow-lg">
      <div className="site-container flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <h2 ref={heading} tabIndex={-1} id="tracking-title" className="font-serif text-xl text-primary">Optional advertising tracking</h2>
          <p className="mt-1 text-sm leading-relaxed">Tracking is {choice === 'allow' ? 'on' : 'off'}. If you allow it, the Meta Pixel shares the pages you visit with Meta for advertising. This may reveal mental health topics you read. You can use the site without tracking and change your choice in the footer.</p>
          {message && <p role="alert">{message}</p>}
        </div>
        <div className="flex flex-wrap gap-3 lg:shrink-0">
          <button type="button" className={actionClass} onClick={() => save('decline')}>Decline tracking</button>
          <button type="button" className={actionClass} onClick={() => save('allow')}>Allow tracking</button>
        </div>
      </div>
    </section>}
  </>
}
