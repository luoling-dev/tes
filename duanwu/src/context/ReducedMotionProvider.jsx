import { createContext, useEffect, useState } from 'react'

export const ReducedMotionContext = createContext(false)

const QUERY = '(prefers-reduced-motion: reduce)'

export function ReducedMotionProvider({ children }) {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia(QUERY).matches
  })

  useEffect(() => {
    if (!window.matchMedia) return
    const mql = window.matchMedia(QUERY)
    const onChange = (e) => setReduced(e.matches)
    mql.addEventListener?.('change', onChange) ?? mql.addListener?.(onChange)
    return () => {
      mql.removeEventListener?.('change', onChange) ?? mql.removeListener?.(onChange)
    }
  }, [])

  return (
    <ReducedMotionContext.Provider value={reduced}>
      {children}
    </ReducedMotionContext.Provider>
  )
}
