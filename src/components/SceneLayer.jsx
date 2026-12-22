import { useEffect, useRef } from 'react'

/** One full-size layer of a pixel scene. Pass `fps` to repaint it as an animation. */
export default function SceneLayer({ paint, fps = 0, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const p = (x, y, w, h, colour) => {
      ctx.fillStyle = colour
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), h)
    }
    let step = 0
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      paint(p, canvas.width, canvas.height, step)
    }
    const fit = () => {
      const { clientWidth, clientHeight } = canvas.parentElement
      const scale = Math.max(2, Math.round(Math.min(clientWidth * 1.4, clientHeight) / 225))
      canvas.width = Math.ceil(clientWidth / scale)
      canvas.height = Math.ceil(clientHeight / scale)
      canvas.style.width = `${canvas.width * scale}px`
      draw()
    }
    fit()
    window.addEventListener('resize', fit)
    const timer = fps && setInterval(() => {
      if (document.hidden || still.matches || window.scrollY > window.innerHeight) return
      step += 1
      draw()
    }, 1000 / fps)
    return () => {
      clearInterval(timer)
      window.removeEventListener('resize', fit)
    }
  }, [paint, fps])
  return <canvas ref={ref} className={`layer ${className}`} aria-hidden="true" />
}
