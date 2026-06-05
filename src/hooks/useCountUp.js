import { useEffect, useState } from 'react'

export function useCountUp(target, shouldStart, duration = 1400) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!shouldStart) return undefined

    const numericTarget = Number.parseInt(String(target).replace(/\D/g, ''), 10) || 0
    const suffix = String(target).replace(/[0-9]/g, '')
    const startedAt = performance.now()
    let frameId

    const tick = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(`${Math.floor(eased * numericTarget)}${suffix}`)

      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frameId)
  }, [target, shouldStart, duration])

  return count
}
