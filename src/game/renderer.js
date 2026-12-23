import { brush, makeCanvas, spriteFrom } from '../art/paint.js'
import { player as playerArt } from '../art/player.js'
import { house, sign, tree } from '../art/props.js'
import { paintGround, tallGrass, TILE } from '../art/tiles.js'
import { DIRECTIONS, STEPS_PER_TILE } from './world.js'

const VIEW_COLS = 15
const VIEW_ROWS = 11
const NIGHT = '#6a7cbc'
// Small official menu sprites, 40x30, which match the scale of the town. Loaded from PokéAPI, never stored here.
const ICONS = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-vii/icons'
const SHADOW = 'rgba(22, 35, 58, 0.28)'

function loadSprites() {
  const { down, up, left } = playerArt
  const frames = ({ stand, step }, mirror) => ({ stand: spriteFrom(stand, mirror), steps: [spriteFrom(step, mirror), spriteFrom(step, !mirror)] })
  const side = (mirror) => ({ stand: spriteFrom(left.stand, mirror), steps: [spriteFrom(left.step, mirror), spriteFrom(left.stand, mirror)] })
  return {
    player: { down: frames(down, false), up: frames(up, false), left: side(false), right: side(true) },
    house: house(),
    tree: tree(),
    sign: sign(),
  }
}

/** Loads a Pokémon into two canvases, itself and its silhouette. Both stay empty until it arrives. */
function loadPokemon(dex) {
  const image = makeCanvas(40, 30)
  const silhouette = makeCanvas(40, 30)
  const source = new Image()
  source.onload = () => {
    image.getContext('2d').drawImage(source, 0, 0)
    const ctx = silhouette.getContext('2d')
    ctx.drawImage(source, 0, 0)
    ctx.globalCompositeOperation = 'source-in'
    ctx.fillStyle = '#0b1020'
    ctx.fillRect(0, 0, 40, 30)
  }
  source.src = `${ICONS}/${dex}.png`
  return { image, silhouette }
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
    if (kind === 'sign') props.push({ image: sprites.sign, x: x * TILE, y: y * TILE, foot })
    if (kind === 'pokemon') props.push({ ...loadPokemon(entity.dex), entity, x: x * TILE - 4, y: foot - 29, foot, ground: map.tile(x, y) })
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

/** A filled circle made of whole pixels, two rows at a time. */
function disc(ctx, cx, cy, r) {
  for (let y = -r; y < r; y += 2) {
    const half = Math.round(Math.sqrt(r * r - y * y) / 2) * 2
    ctx.fillRect(cx - half, cy + y, half * 2, 2)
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
  const dark = makeCanvas(1, 1)
  const darkCtx = dark.getContext('2d')
  const still = window.matchMedia('(prefers-reduced-motion: reduce)')

  /** Picks the largest whole-number zoom that still shows enough tiles, in real screen pixels. */
  function resize() {
    const ratio = window.devicePixelRatio || 1
    const width = canvas.parentElement.clientWidth * ratio
    const height = canvas.parentElement.clientHeight * ratio
    const zoom = Math.max(1, Math.floor(Math.max(Math.min(width / (VIEW_COLS * TILE), height / (VIEW_ROWS * TILE)), Math.min(width / 160, height / 144))))
    canvas.width = Math.ceil(width / zoom)
    canvas.height = Math.ceil(height / zoom)
    dark.width = canvas.width
    dark.height = canvas.height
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
    for (const item of [...props, actor].sort((a, b) => a.foot - b.foot)) {
      if (item.isPlayer) shadow(item.x + 2, item.foot - 4, 12)
      if (item.entity) drawPokemon(item, frame)
      else ctx.drawImage(item.image, item.x, item.y)
      if (item.isPlayer) coverFeet(pose)
    }
    night(camX, camY, frame, pose)
  }

  function drawPokemon({ entity, image, silhouette, x, y, foot, ground: under }, frame) {
    if (under === '~') {
      ctx.fillStyle = 'rgba(214, 240, 248, 0.5)'
      ctx.fillRect(x + 5 - frame, foot - 1, 30 + frame * 2, 1)
      ctx.fillRect(x + 11 + frame, foot + 1, 18 - frame * 2, 1)
    } else shadow(x + 7, foot - 3, 26)
    ctx.drawImage(entity.hidden && !world.found.has(entity.opens) ? silhouette : image, x, y - frame)
    if (under === ',') for (let i = 0; i < entity.w; i++) tallGrass(brush(ctx), (entity.x + i) * TILE, entity.y * TILE, true)
  }

  /** Thins the darkness around a point, so whatever stands there keeps its true colours. */
  function lightPool(x, y, radius, tint) {
    for (let i = 0; i < 4; i++) {
      darkCtx.globalAlpha = 0.32
      darkCtx.fillStyle = '#fff'
      disc(darkCtx, x, y, radius - i * 4)
      darkCtx.globalAlpha = 0.1
      darkCtx.fillStyle = tint
      disc(darkCtx, x, y, radius - i * 4)
    }
    darkCtx.globalAlpha = 1
  }

  /** Night falls over the finished frame, thinner around the player and each Pokémon. Then the windows shine through it. */
  function night(camX, camY, frame, pose) {
    darkCtx.fillStyle = NIGHT
    darkCtx.fillRect(0, 0, dark.width, dark.height)
    for (const { kind, accent = '#ffe9b0', x, y } of map.entities) {
      if (kind === 'pokemon') lightPool(x * TILE + 16 - camX, y * TILE + 4 - camY, 32, accent)
    }
    lightPool(pose.x + 8 - camX, pose.y + 4 - camY, 26, '#ffe9b0')
    ctx.globalCompositeOperation = 'multiply'
    ctx.drawImage(dark, camX, camY)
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
