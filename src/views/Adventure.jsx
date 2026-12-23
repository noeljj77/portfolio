import { useCallback, useEffect, useRef, useState } from 'react'
import Dialog from '../components/Dialog.jsx'
import IndexEntry from '../components/IndexEntry.jsx'
import TextBox from '../components/TextBox.jsx'
import TouchControls from '../components/TouchControls.jsx'
import TrainerCard from '../components/TrainerCard.jsx'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import { createInput } from '../game/input.js'
import { createLoop } from '../game/loop.js'
import { maps } from '../game/maps.js'
import { createRenderer } from '../game/renderer.js'
import { createWorld, facingEntity, stepWorld } from '../game/world.js'
import './Adventure.css'

const ALL_FOUND = { id: 'all-found', text: ['You found all six Pokémon!', 'SNORLAX slept through the whole thing.'] }

export default function Adventure() {
  const canvasRef = useRef(null)
  const inputRef = useRef(null)
  const textRef = useRef(null)
  const worldRef = useRef(null)
  const busyRef = useRef(false)
  const [talk, setTalk] = useState(null)
  const [entry, setEntry] = useState(null)
  const [count, setCount] = useState(0)

  // The loop reads this ref, so opening a menu stops the player without restarting the game.
  useEffect(() => {
    busyRef.current = Boolean(talk || entry)
    inputRef.current?.clear()
  }, [talk, entry])

  const onButton = useCallback((button) => {
    if (textRef.current) textRef.current.advance()
    else if (button === 'a' && !busyRef.current && !worldRef.current.player.moving) {
      const entity = facingEntity(worldRef.current)
      if (entity) setTalk(entity)
    }
  }, [])

  useEffect(() => {
    document.title = `Port Main | ${profile.name}`
    const world = createWorld(maps.port)
    const renderer = createRenderer(canvasRef.current, world)
    const input = createInput(onButton)
    const loop = createLoop({
      update: () => (!busyRef.current || world.player.moving) && stepWorld(world, busyRef.current ? null : input.direction()),
      draw: renderer.draw,
    })
    worldRef.current = world
    inputRef.current = input
    window.addEventListener('resize', renderer.resize)
    loop.start()
    return () => {
      loop.destroy()
      input.destroy()
      window.removeEventListener('resize', renderer.resize)
    }
  }, [onButton])

  const closeTalk = () => {
    const { opens, kind } = talk
    if (kind === 'pokemon' && opens) worldRef.current.found.add(opens)
    setEntry(opens ?? null)
    setTalk(null)
  }
  const closeEntry = () => {
    const { size } = worldRef.current.found
    setEntry(null)
    setCount(size)
    if (size > count && size === projects.length) setTalk(ALL_FOUND)
  }

  return (
    <main className="adventure">
      <h1 className="sr-only">Port Main, adventure mode</h1>
      <nav className="hud" aria-label="Leave the game">
        <a href="#/quick">Quick View</a>
        <a href="#/">Exit</a>
      </nav>
      <p className="found"><i className="ball" aria-hidden="true" /><span className="sr-only">Pokémon found: </span>{count}/{projects.length}</p>
      <div className="stage">
        <canvas ref={canvasRef} role="img" aria-label="A small pixel town. Everything in it is also in Quick View." />
        {!talk && !entry && <p className="hint">Arrows or WASD to walk, Enter to look</p>}
        {talk && <TextBox key={talk.id} ref={textRef} pages={talk.text} onClose={closeTalk} />}
        <p className="sr-only" aria-live="polite">{talk?.text.join(' ')}</p>
      </div>
      <TouchControls
        onPress={(direction) => inputRef.current.press(direction)}
        onRelease={(direction) => inputRef.current.release(direction)}
        onButton={onButton}
      />
      {entry === 'card' && <Dialog className="card-dialog" label="Noel's Trainer Card" onClose={closeEntry}><TrainerCard /></Dialog>}
      {entry && entry !== 'card' && <IndexEntry id={entry} onClose={closeEntry} />}
    </main>
  )
}
