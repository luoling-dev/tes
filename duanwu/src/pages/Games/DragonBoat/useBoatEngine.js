import { useCallback, useEffect, useRef, useState } from 'react'

const COURSE_M = 60
const TOTAL_BOATS = 4
const PLAYER = 0
const STAMINA_MAX = 100
const STAMINA_REGEN = 6 // per second
const STAMINA_COST = 4 // per stroke
const MAX_VEL = 9 // m/s
const FRICTION = 0.9
const STROKE_IMPULSE_MAX = 4.5 // when fresh
const STROKE_COOLDOWN_MS = 80
const HUD_INTERVAL_MS = 100

function createBoats() {
  return Array.from({ length: TOTAL_BOATS }, (_, i) => ({
    id: i,
    pos: 0,
    vel: 0,
    stamina: STAMINA_MAX,
    nextStrokeMs: 0,
    aiPhase: Math.random() * Math.PI * 2,
    finishedMs: null,
  }))
}

export function useBoatEngine() {
  const boatsRef = useRef(createBoats())
  const [hud, setHud] = useState({
    distances: [0, 0, 0, 0],
    playerStamina: STAMINA_MAX,
    timeMs: 0,
    rank: 1,
    phase: 'idle', // idle, running, finished
    finishedTimeMs: null,
  })
  const phaseRef = useRef('idle')
  const startMsRef = useRef(0)
  const lastTickRef = useRef(0)
  const lastHudRef = useRef(0)
  const rafRef = useRef(null)
  const lastStrokeMsRef = useRef(0)
  const finishedFlagsRef = useRef([false, false, false, false])

  const stop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [])

  const start = useCallback(() => {
    stop()
    boatsRef.current = createBoats()
    finishedFlagsRef.current = [false, false, false, false]
    phaseRef.current = 'running'
    const now = performance.now()
    startMsRef.current = now
    lastTickRef.current = now
    lastHudRef.current = now
    lastStrokeMsRef.current = 0
    setHud({
      distances: [0, 0, 0, 0],
      playerStamina: STAMINA_MAX,
      timeMs: 0,
      rank: 1,
      phase: 'running',
      finishedTimeMs: null,
    })
    rafRef.current = requestAnimationFrame(loop)
  }, [stop])

  const reset = useCallback(() => {
    stop()
    boatsRef.current = createBoats()
    finishedFlagsRef.current = [false, false, false, false]
    phaseRef.current = 'idle'
    setHud({
      distances: [0, 0, 0, 0],
      playerStamina: STAMINA_MAX,
      timeMs: 0,
      rank: 1,
      phase: 'idle',
      finishedTimeMs: null,
    })
  }, [stop])

  const paddle = useCallback(() => {
    if (phaseRef.current !== 'running') return
    const now = performance.now()
    if (now - lastStrokeMsRef.current < STROKE_COOLDOWN_MS) return
    lastStrokeMsRef.current = now
    const b = boatsRef.current[PLAYER]
    if (b.stamina <= 0) {
      b.vel = Math.min(MAX_VEL, b.vel + STROKE_IMPULSE_MAX * 0.25)
      return
    }
    const fatigueFactor = Math.max(0.3, b.stamina / STAMINA_MAX)
    const impulse = STROKE_IMPULSE_MAX * fatigueFactor
    b.vel = Math.min(MAX_VEL, b.vel + impulse)
    b.stamina = Math.max(0, b.stamina - STAMINA_COST)
  }, [])

  function loop(t) {
    const dt = Math.min(0.05, (t - lastTickRef.current) / 1000)
    lastTickRef.current = t

    const boats = boatsRef.current
    for (let i = 0; i < boats.length; i++) {
      const b = boats[i]
      if (i !== PLAYER && b.pos < COURSE_M) {
        // AI: sinusoidal cadence + noise
        b.aiPhase += dt * (1.4 + i * 0.3)
        const cadence = Math.sin(b.aiPhase) * 0.5 + 0.5
        const targetVel = (3.5 + i * 0.4) + cadence * 2 // varying difficulty
        b.vel = b.vel * 0.85 + targetVel * 0.15
      } else if (i === PLAYER) {
        // Player decay
        b.vel *= 1 - (1 - FRICTION) * dt * 4
        b.stamina = Math.min(STAMINA_MAX, b.stamina + STAMINA_REGEN * dt)
      }

      if (b.pos < COURSE_M) {
        b.pos = Math.min(COURSE_M, b.pos + b.vel * dt)
        if (b.pos >= COURSE_M && !finishedFlagsRef.current[i]) {
          finishedFlagsRef.current[i] = true
          b.finishedMs = t - startMsRef.current
        }
      }
    }

    // Check if all done OR player finished + 5 s grace
    const playerB = boats[PLAYER]
    const playerDone = playerB.pos >= COURSE_M
    const allDone = boats.every((b) => b.pos >= COURSE_M)
    const timeMs = t - startMsRef.current
    const playerFinishedTime = playerB.finishedMs
    const stop1 = allDone || (playerDone && timeMs - (playerFinishedTime || 0) > 4000)

    if (t - lastHudRef.current >= HUD_INTERVAL_MS || stop1) {
      lastHudRef.current = t
      const distances = boats.map((b) => b.pos)
      const rank = boats
        .map((b, i) => ({ i, pos: b.pos }))
        .sort((a, b) => b.pos - a.pos)
        .findIndex((b) => b.i === PLAYER) + 1
      setHud((prev) => ({
        ...prev,
        distances,
        playerStamina: playerB.stamina,
        timeMs: stop1 ? (playerB.finishedMs ?? timeMs) : timeMs,
        rank,
        phase: stop1 ? 'finished' : 'running',
        finishedTimeMs: stop1 ? playerB.finishedMs : null,
      }))
    }

    if (stop1) {
      phaseRef.current = 'finished'
      stop()
      return
    }

    rafRef.current = requestAnimationFrame(loop)
  }

  useEffect(() => stop, [stop])

  return { hud, start, reset, paddle, courseM: COURSE_M }
}
