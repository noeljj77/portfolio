const MOVE = {
  ArrowUp: 'up', KeyW: 'up',
  ArrowDown: 'down', KeyS: 'down',
  ArrowLeft: 'left', KeyA: 'left',
  ArrowRight: 'right', KeyD: 'right',
}
const BUTTONS = { Enter: 'a', Space: 'a', KeyZ: 'a', KeyX: 'b', Escape: 'b' }

/** Tracks held directions from keys and touch. The most recent one wins. */
export function createInput(onButton) {
  const held = []
  const press = (direction) => {
    if (!held.includes(direction)) held.push(direction)
  }
  const release = (direction) => {
    const index = held.indexOf(direction)
    if (index >= 0) held.splice(index, 1)
  }
  const clear = () => held.splice(0)

  const onKeyDown = (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    // Links, buttons and open dialogs keep their normal keys.
    if (event.target.closest?.('a, button, dialog')) return
    const direction = MOVE[event.code]
    const button = BUTTONS[event.code]
    if (!direction && !button) return
    event.preventDefault()
    if (direction) press(direction)
    else if (!event.repeat) onButton(button)
  }
  const onKeyUp = (event) => MOVE[event.code] && release(MOVE[event.code])

  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', clear)

  return {
    press,
    release,
    clear,
    direction: () => held.at(-1),
    destroy() {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', clear)
    },
  }
}
