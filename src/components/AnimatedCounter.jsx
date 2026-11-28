import { useState, useEffect, useRef } from 'react'

/**
 * AnimatedCounter — animates from 0 to `end` when the element scrolls into view.
 *
 * @param {number}   end          - Target number to count up to (e.g. 170)
 * @param {string}   [suffix='']  - Text appended after the number (e.g. '+')
 * @param {number}   [duration=2000] - Animation duration in ms
 * @param {number}   [decimals=0] - Number of decimal places to show
 * @param {string}   [className=''] - Additional CSS classes
 */
export default function AnimatedCounter({
  end,
  suffix = '',
  duration = 2000,
  decimals = 0,
  className = '',
}) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          animateCount()
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [end, duration])

  function animateCount() {
    const startTime = performance.now()

    function tick(now) {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)

      // easeOutExpo — smooth deceleration
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      const current = eased * end

      setCount(current)

      if (progress < 1) {
        requestAnimationFrame(tick)
      }
    }

    requestAnimationFrame(tick)
  }

  return (
    <span ref={ref} className={'animated-counter ' + className}>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  )
}
