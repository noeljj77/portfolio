import { creatures } from '../art/creatures.js'
import { brush, spriteFrom } from '../art/paint.js'
import { player as playerArt } from '../art/player.js'
import { barrier, house, sign, tree } from '../art/props.js'
import { paintGround, tallGrass, TILE } from '../art/tiles.js'
import { DIRECTIONS, STEPS_PER_TILE } from './world.js'

const VIEW_COLS = 15
const VIEW_ROWS = 11
const NIGHT = '#5a6fae'
const SHADOW = 'rgba(22, 35, 58, 0.28)'

function loadSprites() {
  const { down, up, left } = playerArt
  const frames = ({ stand, step }, mirror) => ({ stand: spriteFrom(stand, mirror), steps: [spriteFrom(step, mirror), spriteFrom(step, !mirror)] })
  const side = (mirror) => ({ stand: spriteFrom(left.stand, mirror), steps: [spriteFrom(left.step, mirror), spriteFrom(left.stand, mirror)] })
  return {
    player: { down: frames(down, false), up: frames(up, false), left: side(false), right: side(true) },
    creatures: Object.fromEntries(Object.entries(creatures).map(([id, { grid }]) => [id, { left: spriteFrom(grid), right: spriteFrom(grid, true) }])),
    house: house(),
    tree: tree(),
    sign: sign(),
    barrier: barrier(),
  }
}

/** Static things to draw, each with the y position of its feet for depth sorting. */
function buildProps(map, sprites) {
  const props = []
  for (let y = 0; y < map.height; y += 2) {
    for (let x = 0; x < map.width; x += 2) {
      if (map.tile(x, y) === 'T') props.push({ image: sprites.tree, x: x * TILE, y: y * TILE - 6, foot: (y + 2) * TILE })
    }
  }
  for (const entity of map.entities) {
    const { kind, x, y, h = 1 } = entity
    const foot = (y + h) * TILE
    if (kind === 'house') props.push({ image: sprites.house, x: x * TILE - 2, y: y * TILE - 8, foot })
    if (kind === 'sign' || kind === 'barrier') props.push({ image: sprites[kind], x: x * TILE, y: y * TILE, foot })
    if (kind === 'creature') props.push({ facings: sprites.creatures[entity.creature], home: x * TILE, y: y * TILE - 9, foot, idle: true })
  }
  return props
}

function playerPose(player) {
  const { x, y } = DIRECTIONS[player.facing]
  const progress = player.moving ? player.step / STEPS_PER_TILE : 0
  return {
    x: Math.round((player.x + x * progress) * TILE),
    y: Math.round((player.y + y * progress) * TILE),
    stepping: player.moving && progress < 0.6,
  }
}

const follow = (centre, view, world) => (world <= view ? Math.round((world - view) / 2) : Math.min(Math.max(centre - Math.round(view / 2), 0), world - view))

export function createRenderer(canvas, world) {
  const ctx = canvas.getContext('2d')
  const { map, player } = world
  const sprites = loadSprites()
  const ground = [paintGround(map, 0), paintGround(map, 1)]
  const props = buildProps(map, sprites)
  const lights = map.entities.filter((e) => e.kind === 'house').flatMap(({ x, y }) => [
    { x: x * TILE + 11, y: y * TILE + 41, w: 14, h: 9, spill: 7 },
    { x: x * TILE + 55, y: y * TILE + 41, w: 14, h: 9, spill: 7 },
    { x: x * TILE + 36, y: y * TILE + 44, w: 8, h: 4, spill: 9 },
  ])
  const fireflies = Array.from({ length: 26 }, (_, i) => ({ x: 34 + ((i * 97) % ((map.width - 5) * TILE)), y: 36 + ((i * 61) % ((map.height - 5) * TILE)) }))
  const still = window.matchMedia('(prefers-reduced-motion: reduce)')

  /** Picks the largest whole-number zoom that still shows enough tiles, in real screen pixels. */
  function resize() {
    const ratio = window.devicePixelRatio || 1
    const width = canvas.parentElement.clientWidth * ratio
    const height = canvas.parentElement.clientHeight * ratio
    const zoom = Math.max(1, Math.floor(Math.max(Math.min(width / (VIEW_COLS * TILE), height / (VIEW_ROWS * TILE)), Math.min(width / 160, height / 144))))
    canvas.width = Math.ceil(width / zoom)
    canvas.height = Math.ceil(height / zoom)
    canvas.style.width = `${(canvas.width * zoom) / ratio}px`
    canvas.style.height = `${(canvas.height * zoom) / ratio}px`
  }

  function shadow(x, y, w) {
    ctx.fillStyle = SHADOW
    ctx.fillRect(x + 1, y, w - 2, 3)
    ctx.fillRect(x, y + 1, w, 1)
  }

  function draw(time) {
    const frame = still.matches ? 0 : Math.floor(time / 600) % 2
    const pose = playerPose(player)
    const camX = follow(pose.x + 8, canvas.width, map.width * TILE)
    const camY = follow(pose.y + 8, canvas.height, map.height * TILE)

    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.fillStyle = '#2f6f4a'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.translate(-camX, -camY)
    ctx.drawImage(ground[frame], 0, 0)

    const { stand, steps } = sprites.player[player.facing]
    const actor = { image: pose.stepping ? steps[player.foot] : stand, x: pose.x, y: pose.y - 6, foot: pose.y + TILE, isPlayer: true }
    for (const item of props) {
      if (!item.facings) continue
      // Creatures turn to face the player and lean away, so the two never overlap.
      const toRight = pose.x > item.home
      item.image = toRight ? item.facings.right : item.facings.left
      item.x = item.home - (toRight ? 8 : 0)
    }
    for (const item of [...props, actor].sort((a, b) => a.foot - b.foot)) {
      if (item.isPlayer) shadow(item.x + 2, item.foot - 4, 12)
      if (item.idle) shadow(item.x + 5, item.foot - 3, 14)
      ctx.drawImage(item.image, item.x, item.y - (item.idle ? frame : 0))
      if (item.isPlayer) coverFeet(pose)
    }
    night(camX, camY, frame)
  }

  /** Night falls over the finished frame, then the windows shine through it. */
  function night(camX, camY, frame) {
    ctx.globalCompositeOperation = 'multiply'
    ctx.fillStyle = NIGHT
    ctx.fillRect(camX, camY, canvas.width, canvas.height)
    ctx.globalCompositeOperation = 'lighter'
    for (const { x, y, w, h, spill } of lights) {
      ctx.fillStyle = 'rgba(255, 176, 74, 0.6)'
      ctx.fillRect(x, y, w, h)
      ctx.fillStyle = 'rgba(255, 176, 74, 0.09)'
      for (let i = 1; i <= 3; i++) ctx.fillRect(x - i * 4, y - i * 2, w + i * 8, h + i * spill)
    }
    ctx.globalCompositeOperation = 'source-over'
    ctx.fillStyle = '#e8f79a'
    fireflies.forEach(({ x, y }, i) => {
      if ((frame + i) % 3) ctx.fillRect(x + ((frame + i) % 2) * 2, y - frame, 1, 1)
    })
  }

  function coverFeet(pose) {
    const p = brush(ctx)
    for (const row of new Set([Math.floor(pose.y / TILE), Math.ceil(pose.y / TILE)])) {
      for (const col of new Set([Math.floor(pose.x / TILE), Math.ceil(pose.x / TILE)])) {
        if (map.tile(col, row) === ',') tallGrass(p, col * TILE, row * TILE, true)
      }
    }
  }

  resize()
  return { draw, resize }
}
