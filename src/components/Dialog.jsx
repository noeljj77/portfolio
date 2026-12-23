import { useEffect, useRef } from 'react'

/** Native modal dialog. It traps focus and closes on Esc. Focus starts at the top, so small screens open there. */
export default function Dialog({ className, label, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => {
    ref.current.showModal()
    ref.current.focus()
    ref.current.scrollTop = 0
  }, [])
  return (
    <dialog ref={ref} className={className} aria-label={label} tabIndex={-1} onClose={onClose}>
      {children}
      <button type="button" className="dialog-close" onClick={() => ref.current.close()}>Close</button>
    </dialog>
  )
}
