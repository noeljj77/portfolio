import { useRef } from 'react'
import './TouchControls.css'

/** On-screen D-pad and buttons. Sliding a thumb across the pad changes direction. */
export default function TouchControls({ onPress, onRelease, onButton }) {
  const current = useRef(null)

  const steer = (event) => {
    const box = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - (box.left + box.width / 2)
    const y = event.clientY - (box.top + box.height / 2)
    if (Math.hypot(x, y) < 10) return
    const next = Math.abs(x) > Math.abs(y) ? (x > 0 ? 'right' : 'left') : y > 0 ? 'down' : 'up'
    if (next === current.current) return
    stop()
    current.current = next
    onPress(next)
  }
  const stop = () => {
    if (current.current) onRelease(current.current)
    current.current = null
  }
  const tap = (button) => ({
    onPointerDown: (event) => {
      event.preventDefault()
      onButton(button)
    },
    tabIndex: -1,
  })

  return (
    <div className="touch" aria-hidden="true">
      <div
        className="pad"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          steer(event)
        }}
        onPointerMove={(event) => current.current && steer(event)}
        onPointerUp={stop}
        onPointerCancel={stop}
      >
        <i /><i /><i /><i />
      </div>
      <div className="buttons">
        <button type="button" {...tap('b')}>B</button>
        <button type="button" {...tap('a')}>A</button>
      </div>
    </div>
  )
}
