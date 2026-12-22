import { useEffect, useRef, useState } from 'react'

const clamp = (value) => Math.min(1, Math.max(0, value))
const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Ways to measure an element's scroll progress, each from 0 to 1. */
export const progress = {
  leaving: (rect) => clamp(-rect.top / rect.height),
  entering: (rect, view) => clamp((view - rect.top) / view),
  passingMiddle: (rect, view) => clamp((view * 0.55 - rect.top) / rect.height),
}

/**
 * Writes scroll progress to the CSS variable --p on an element, outside React state so
 * scrolling never re-renders. With reduced motion --p stays unset and CSS uses its fallback.
 */
export function useScrollVar(measure, onChange) {
  const ref = useRef(null)
  useEffect(() => {
    if (prefersStill()) return
    const element = ref.current
    let queued = 0
    const update = () => {
      queued = 0
      const value = measure(element.getBoundingClientRect(), window.innerHeight)
      element.style.setProperty('--p', value.toFixed(4))
      onChange?.(value, element)
    }
    const queue = () => (queued ||= requestAnimationFrame(update))
    update()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(queued)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [measure, onChange])
  return ref
}

/** Adds data-seen the first time an element scrolls into view, which starts its entrance. */
export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      ref.current.dataset.seen = ''
      observer.disconnect()
    }, { rootMargin: '0px 0px -15% 0px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return ref
}

/** Returns the id of whichever element currently crosses the reading line. */
export function useCurrent(ids, line = 50) {
  const [current, setCurrent] = useState(null)
  const key = ids.join()
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: `-${line}% 0px -${99 - line}% 0px` },
    )
    for (const id of key.split(',')) observer.observe(document.getElementById(id))
    return () => observer.disconnect()
  }, [key, line])
  return current
}

/** Scrolls to a section and moves keyboard focus there. */
export function jumpTo(id) {
  const element = document.getElementById(id)
  if (!element) return
  element.scrollIntoView({ behavior: prefersStill() ? 'auto' : 'smooth' })
  element.focus({ preventScroll: true })
}
