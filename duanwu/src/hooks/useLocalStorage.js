import { useCallback, useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const read = useCallback(() => {
    try {
      const raw = window.localStorage.getItem(key)
      return raw == null ? initialValue : JSON.parse(raw)
    } catch {
      return initialValue
    }
  }, [key, initialValue])

  const [value, setValue] = useState(read)

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* ignore quota errors */
    }
  }, [key, value])

  return [value, setValue]
}
