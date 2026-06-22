export const fadeInUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

export const fadeInUpTransition = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1],
}

export const stagger = (delay = 0.08) => ({
  hidden: {},
  visible: { transition: { staggerChildren: delay } },
})

export const drawPath = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.2 } },
  },
}

export const sealDrop = {
  hidden: { scale: 0.4, opacity: 0, rotate: -8 },
  visible: {
    scale: 1,
    opacity: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 280, damping: 16 },
  },
}

export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] },
}

export function withReducedMotion(variants, reduced) {
  if (!reduced) return variants
  const flatten = (obj) => {
    if (!obj || typeof obj !== 'object') return obj
    const out = {}
    for (const k of Object.keys(obj)) {
      if (k === 'transition') continue
      out[k] = obj[k]
    }
    return { ...out, transition: { duration: 0 } }
  }
  const result = {}
  for (const key of Object.keys(variants)) {
    result[key] = flatten(variants[key])
  }
  return result
}
