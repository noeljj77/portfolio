export const STEPS_PER_TILE = 12 // at 60 steps a second, one tile takes a fifth of a second
const TURN_STEPS = 5 // a quick tap turns the player without walking

export const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
}

export function createWorld(map) {
  return { map, found: new Set(), player: { ...map.spawn, step: 0, turn: 0, foot: 0, moving: false, walking: false } }
}

/** Advances the world by one fixed step. `direction` is the held direction, if any. */
export function stepWorld(world, direction) {
  const { map, player } = world

  if (player.moving) {
    player.step += 1
    if (player.step < STEPS_PER_TILE) return
    const { x, y } = DIRECTIONS[player.facing]
    player.x += x
    player.y += y
    player.step = 0
    player.foot = 1 - player.foot
    player.moving = false
  }

  if (!direction) {
    player.walking = false
    player.turn = 0
    return
  }
  if (player.facing !== direction) {
    player.facing = direction
    // Someone already walking turns the corner without pausing.
    if (!player.walking) player.turn = TURN_STEPS
  }
  if (player.turn > 0) {
    player.turn -= 1
    return
  }
  const { x, y } = DIRECTIONS[direction]
  player.moving = !map.isSolid(player.x + x, player.y + y)
  player.walking = player.moving
}

/** Whatever the player is facing, or undefined. */
export function facingEntity({ map, player }) {
  const { x, y } = DIRECTIONS[player.facing]
  return map.entityAt(player.x + x, player.y + y)
}

/** Every tile that can be walked to from the spawn point, as 'x,y' strings. */
export function reachableTiles(map) {
  const seen = new Set([`${map.spawn.x},${map.spawn.y}`])
  const queue = [map.spawn]
  while (queue.length) {
    const { x, y } = queue.pop()
    for (const d of Object.values(DIRECTIONS)) {
      const next = { x: x + d.x, y: y + d.y }
      const key = `${next.x},${next.y}`
      if (seen.has(key) || map.isSolid(next.x, next.y)) continue
      seen.add(key)
      queue.push(next)
    }
  }
  return seen
}
