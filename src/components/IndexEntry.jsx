import { useEffect, useRef } from 'react'
import { creatures } from '../art/creatures.js'
import { projects } from '../data/projects.js'
import Sprite from './Sprite.jsx'
import './IndexEntry.css'

/** Repo Index entry for one project and the creature that stands for it. */
export default function IndexEntry({ id, onClose }) {
  const ref = useRef(null)
  const titleRef = useRef(null)
  const project = projects.find((item) => item.id === id)
  const creature = creatures[id]

  // A native modal dialog traps focus and closes on Esc.
  // Focus starts on the title, so small screens open at the top.
  useEffect(() => {
    ref.current.showModal()
    titleRef.current.focus()
  }, [])

  return (
    <dialog ref={ref} className="entry box" aria-labelledby="entry-title" onClose={onClose}>
      <div className="portrait"><Sprite grid={creature.grid} scale={6} /></div>
      <div>
        <h2 id="entry-title" ref={titleRef} tabIndex={-1}>{creature.name}</h2>
        <p className="entry-note">{creature.note}</p>
        <dl>
          <dt>Project</dt><dd>{project.name}, {project.role.toLowerCase()}</dd>
          <dt>Status</dt><dd>{project.status}</dd>
          <dt>Type</dt><dd>{project.stack.join(' / ')}</dd>
          <dt>What it does</dt><dd>{project.summary}</dd>
          <dt>Hardest problem</dt><dd>{project.hardest}</dd>
        </dl>
        <p className="entry-links">
          {project.links.map(({ label, url }) => <a key={url} href={url} target="_blank" rel="noreferrer">{label}</a>)}
          <button type="button" onClick={() => ref.current.close()}>Close</button>
        </p>
      </div>
    </dialog>
  )
}
