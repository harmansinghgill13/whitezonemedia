import { useEffect, useRef, useState } from 'react'

/**
 * Reveal — animates children into view when they scroll into the viewport.
 * Uses IntersectionObserver (zero scroll-listeners, zero lag).
 *
 * @param {'up'|'down'|'left'|'right'|'none'} [direction='up']  - Direction of entry
 * @param {number}   [delay=0]     - Delay in ms before animating
 * @param {number}   [duration=600] - Animation duration in ms
 * @param {number}   [distance=28]  - Translate distance in px
 * @param {number}   [threshold=0.1] - IntersectionObserver threshold
 * @param {boolean}  [once=true]   - Only animate once
 * @param {string}   [className]
 * @param {object}   [style]
 * @param {string}   [as='div']    - HTML tag to render
 */
export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 600,
  distance = 28,
  threshold = 0.1,
  once = true,
  className = '',
  style = {},
  as: Tag = 'div',
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || (once && done)) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          if (once) {
            setDone(true)
            observer.unobserve(el)
          }
        } else if (!once) {
          setVisible(false)
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, once, done])

  const transforms = {
    up: `translateY(${distance}px)`,
    down: `translateY(${-distance}px)`,
    left: `translateX(${distance}px)`,
    right: `translateX(${-distance}px)`,
    none: 'none',
  }

  const styles = {
    transition: `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1), transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1)`,
    opacity: visible ? 1 : 0,
    transform: visible ? 'translate(0, 0)' : transforms[direction] || transforms.up,
    transitionDelay: `${delay}ms`,
    willChange: visible ? 'auto' : 'transform, opacity',
    ...style,
  }

  return (
    <Tag ref={ref} className={className} style={styles}>
      {children}
    </Tag>
  )
}
