import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

export function useReducedMotion() {
  const [reduce, setReduce] = useState(prefersReducedMotion)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduce(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduce
}
