const STEP_MS = 1000 / 60
const MAX_CATCH_UP = 5

/** Runs `update` at a fixed 60 steps a second and `draw` once per screen refresh. */
export function createLoop({ update, draw }) {
  let frameId = 0
  let last = 0
  let owed = 0

  const tick = (now) => {
    frameId = requestAnimationFrame(tick)
    owed = Math.min(owed + now - last, STEP_MS * MAX_CATCH_UP)
    last = now
    while (owed >= STEP_MS) {
      update()
      owed -= STEP_MS
    }
    draw(now)
  }
  const start = () => {
    if (frameId || document.hidden) return
    last = performance.now()
    owed = 0
    frameId = requestAnimationFrame(tick)
  }
  const stop = () => {
    cancelAnimationFrame(frameId)
    frameId = 0
  }
  const onVisibility = () => (document.hidden ? stop() : start())
  document.addEventListener('visibilitychange', onVisibility)

  return {
    start,
    destroy() {
      stop()
      document.removeEventListener('visibilitychange', onVisibility)
    },
  }
}
