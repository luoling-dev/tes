import { useContext } from 'react'
import { ReducedMotionContext } from '../context/ReducedMotionProvider.jsx'

export function useReducedMotion() {
  return useContext(ReducedMotionContext)
}
