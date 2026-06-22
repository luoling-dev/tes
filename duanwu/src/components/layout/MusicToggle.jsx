import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Music2, VolumeX } from 'lucide-react'
import { cn } from '../../utils/cn'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import styles from './MusicToggle.module.css'

const AUDIO_SRC = '/audio/guzheng-loop.mp3'

export function MusicToggle() {
  const { t } = useTranslation('common')
  const [on, setOn] = useLocalStorage('duanwu.music.on', false)
  const audioRef = useRef(null)
  const onRef = useRef(on)

  useEffect(() => { onRef.current = on }, [on])

  const ensureAudio = () => {
    if (audioRef.current) return audioRef.current
    const audio = new Audio(AUDIO_SRC)
    audio.loop = true
    audio.volume = 0.35
    audio.preload = 'none'
    audio.addEventListener('error', () => {
      if (onRef.current) setOn(false)
    })
    audioRef.current = audio
    return audio
  }

  useEffect(() => {
    return () => {
      audioRef.current?.pause()
    }
  }, [])

  const toggle = () => {
    const audio = ensureAudio()
    if (on) {
      audio.pause()
      setOn(false)
      return
    }
    const playPromise = audio.play()
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => setOn(true)).catch(() => setOn(false))
    } else {
      setOn(true)
    }
  }

  const label = on ? t('music.on') : t('music.off')
  const Icon = on ? Music2 : VolumeX

  return (
    <button
      type="button"
      className={cn(styles.btn, on && styles.btnOn)}
      onClick={toggle}
      aria-pressed={on}
      aria-label={label}
      title={label}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  )
}
