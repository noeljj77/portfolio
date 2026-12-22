import { useEffect, useRef } from 'react'
import { drawHarbour } from '../art/harbourScene.js'

const STEP_MS = 125

export default function HarbourCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let step = 0

    const paint = () => drawHarbour(ctx, canvas.width, canvas.height, step)
    const fit = () => {
      const { clientWidth, clientHeight } = canvas.parentElement
      const scale = Math.max(2, Math.round(Math.min(clientWidth, clientHeight) / 190))
      canvas.width = Math.ceil(clientWidth / scale)
      canvas.height = Math.ceil(clientHeight / scale)
      canvas.style.width = `${canvas.width * scale}px`
      paint()
    }
    const timer = setInterval(() => {
      if (document.hidden || still.matches) return
      step += 1
      paint()
    }, STEP_MS)

    fit()
    window.addEventListener('resize', fit)
    return () => {
      clearInterval(timer)
      window.removeEventListener('resize', fit)
    }
  }, [])

  return <canvas ref={ref} className="harbour" aria-hidden="true" />
}
