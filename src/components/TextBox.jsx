import { useEffect, useImperativeHandle, useState } from 'react'
import './TextBox.css'

const LETTER_MS = 28

/** Dialogue box. `ref.advance()` finishes the current page, then moves on, then closes. */
export default function TextBox({ pages, onClose, ref }) {
  const [page, setPage] = useState(0)
  const [shown, setShown] = useState(0)
  const text = pages[page]
  const done = shown >= text.length

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(text.length)
      return
    }
    setShown(0)
    const timer = setInterval(() => setShown((count) => {
      if (count >= text.length) clearInterval(timer)
      return count + 1
    }), LETTER_MS)
    return () => clearInterval(timer)
  }, [text])

  const advance = () => {
    if (!done) setShown(text.length)
    else if (page < pages.length - 1) {
      setShown(0)
      setPage(page + 1)
    } else onClose()
  }
  useImperativeHandle(ref, () => ({ advance }))

  return (
    <div className="textbox box" onClick={advance}>
      <p aria-hidden="true">
        {text.slice(0, shown)}
        <span className="unseen">{text.slice(shown)}</span>
      </p>
      {done && <span className="next" aria-hidden="true" />}
    </div>
  )
}
