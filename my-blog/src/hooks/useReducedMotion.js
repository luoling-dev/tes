import { useContext } from 'react'
import { ReducedMotionContext } from './ReducedMotionProvider.jsx'

export function useReducedMotion() {
  return useContext(ReducedMotionContext)
}
