import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion.js'

const TYPE_SPEED = 65
const ERASE_SPEED = 35
const HOLD_DURATION = 1700
const GAP_DURATION = 400

export function TypeWriter({ phrases = [], className }) {
  const reduced = useReducedMotion()
  const [text, setText] = useState(reduced && phrases.length ? phrases[0] : '')
  const [showCaret, setShowCaret] = useState(true)
  const idxRef = useRef(0)
  const phraseRef = useRef(0)

  useEffect(() => {
    if (reduced || !phrases.length) return
    let timeoutId
    let phase = 'typing' // typing | holding | erasing | gap

    const step = () => {
      const phrase = phrases[phraseRef.current]
      if (phase === 'typing') {
        const next = phrase.slice(0, idxRef.current + 1)
        setText(next)
        idxRef.current += 1
        if (idxRef.current >= phrase.length) {
          phase = 'holding'
          timeoutId = setTimeout(step, HOLD_DURATION)
        } else {
          timeoutId = setTimeout(step, TYPE_SPEED)
        }
      } else if (phase === 'holding') {
        phase = 'erasing'
        timeoutId = setTimeout(step, ERASE_SPEED)
      } else if (phase === 'erasing') {
        const next = phrase.slice(0, Math.max(0, idxRef.current - 1))
        setText(next)
        idxRef.current = Math.max(0, idxRef.current - 1)
        if (idxRef.current === 0) {
          phase = 'gap'
          phraseRef.current = (phraseRef.current + 1) % phrases.length
          timeoutId = setTimeout(step, GAP_DURATION)
        } else {
          timeoutId = setTimeout(step, ERASE_SPEED)
        }
      } else if (phase === 'gap') {
        phase = 'typing'
        timeoutId = setTimeout(step, TYPE_SPEED)
      }
    }
    timeoutId = setTimeout(step, 600)
    return () => clearTimeout(timeoutId)
  }, [phrases, reduced])

  useEffect(() => {
    if (reduced) return
    const id = setInterval(() => setShowCaret((s) => !s), 530)
    return () => clearInterval(id)
  }, [reduced])

  return (
    <span className={className}>
      <span>{text}</span>
      <span aria-hidden="true" style={{ opacity: showCaret ? 1 : 0 }}>|</span>
    </span>
  )
}
