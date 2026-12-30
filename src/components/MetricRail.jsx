import { useEffect, useRef, useState } from 'react'
import { heroMetrics } from '../data/dataset.js'

export default function MetricRail() {
  const railRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return undefined
    let frameId

    const finish = () => setProgress(1)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish()
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        const start = performance.now()
        const duration = 1200
        const tick = (now) => {
          const elapsed = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - elapsed, 3)
          setProgress(eased)
          if (elapsed < 1) frameId = requestAnimationFrame(tick)
        }
        frameId = requestAnimationFrame(tick)
        observer.disconnect()
      },
      { threshold: 0.4 },
    )
    observer.observe(rail)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <dl className="metric-rail" ref={railRef} aria-label="Dataset highlights">
      {heroMetrics.map((metric) => {
        const displayed = (metric.value * progress).toFixed(metric.decimals ?? 0)
        const finalValue = `${metric.value.toFixed?.(metric.decimals ?? 0) ?? metric.value}${metric.suffix ?? ''}`
        return (
          <div className="metric" key={metric.label} aria-label={`${finalValue} ${metric.label}`}>
            <dd aria-hidden="true">{displayed}{metric.suffix}</dd>
            <dt>{metric.label}</dt>
          </div>
        )
      })}
    </dl>
  )
}
