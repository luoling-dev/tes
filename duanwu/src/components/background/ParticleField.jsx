import { useCallback, useEffect, useMemo, useState } from 'react'
import Particles, { ParticlesProvider } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './ParticleField.module.css'

const LEAF_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5fb267" stop-opacity=".95"/>
      <stop offset="100%" stop-color="#2e7d32" stop-opacity=".88"/>
    </linearGradient>
  </defs>
  <path d="M32 4 C 48 16 54 36 32 60 C 10 36 16 16 32 4 Z" fill="url(#g)" stroke="#1f5c25" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M32 6 L32 58" stroke="#1f5c25" stroke-width="1" opacity=".55"/>
</svg>`)

const LEAF_URL = `data:image/svg+xml;utf8,${LEAF_SVG}`

const initEngine = async (engine) => {
  await loadSlim(engine)
}

export default function ParticleField() {
  const reduced = useReducedMotion()
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches
  )

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mql = window.matchMedia('(max-width: 640px)')
    const onChange = (e) => setIsMobile(e.matches)
    if (mql.addEventListener) mql.addEventListener('change', onChange)
    else mql.addListener?.(onChange)
    return () => {
      if (mql.removeEventListener) mql.removeEventListener('change', onChange)
      else mql.removeListener?.(onChange)
    }
  }, [])

  const options = useMemo(
    () => ({
      fpsLimit: 60,
      detectRetina: true,
      fullScreen: { enable: false },
      pauseOnBlur: true,
      pauseOnOutsideViewport: true,
      background: { color: 'transparent' },
      particles: {
        number: {
          value: isMobile ? 10 : 22,
          density: { enable: true, area: 900 },
        },
        shape: {
          type: 'image',
          options: {
            image: { src: LEAF_URL, width: 64, height: 64 },
          },
        },
        opacity: { value: { min: 0.45, max: 0.9 } },
        size: { value: { min: 12, max: 26 } },
        move: {
          enable: true,
          direction: 'bottom',
          speed: { min: 0.4, max: 1.1 },
          straight: false,
          outModes: { default: 'out' },
        },
        rotate: {
          value: { min: -30, max: 30 },
          direction: 'random',
          animation: { enable: true, speed: 5, sync: false },
        },
        tilt: {
          enable: true,
          value: { min: -25, max: 25 },
          direction: 'random',
          animation: { enable: true, speed: 8, sync: false },
        },
        wobble: {
          enable: true,
          distance: 14,
          speed: { min: -8, max: 8 },
        },
      },
      interactivity: {
        detectsOn: 'window',
        events: { onHover: { enable: false }, onClick: { enable: false } },
      },
    }),
    [isMobile]
  )

  const stableInit = useCallback(initEngine, [])

  if (reduced) return null

  return (
    <div className={styles.field} aria-hidden="true">
      <ParticlesProvider init={stableInit}>
        <Particles id="duanwu-leaves" options={options} />
      </ParticlesProvider>
    </div>
  )
}
