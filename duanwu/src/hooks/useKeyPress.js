import { useEffect } from 'react'

export function useKeyPress(keys, handler, { enabled = true, preventDefault = false } = {}) {
  useEffect(() => {
    if (!enabled) return
    const set = Array.isArray(keys) ? keys : [keys]
    const onKeyDown = (e) => {
      if (set.includes(e.key) || set.includes(e.code)) {
        if (preventDefault) e.preventDefault()
        handler(e)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [keys, handler, enabled, preventDefault])
}
