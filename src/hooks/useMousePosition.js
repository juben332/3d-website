import { useState, useEffect } from 'react'

/**
 * Tracks normalised mouse position in the range [-1, 1]
 * and raw pixel position. Updates on mousemove.
 */
export function useMousePosition() {
  const [mouse, setMouse] = useState({ x: 0, y: 0, px: 0, py: 0 })

  useEffect(() => {
    const handler = (e) => {
      setMouse({
        x:  (e.clientX / window.innerWidth)  * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
        px: e.clientX,
        py: e.clientY,
      })
    }
    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return mouse
}
