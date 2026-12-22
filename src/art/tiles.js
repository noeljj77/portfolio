import { brush, makeCanvas } from './paint.js'

export const TILE = 16

const noise = (x, y) => ((x * 73856093) ^ (y * 19349663)) >>> 0

function grass(p, x, y, col, row) {
  p(x, y, 16, 16, 'g')
  // A few blades per tile, placed so neighbouring tiles differ.
  const n = noise(col, row)
  for (let i = 0; i < 3; i++) {
    const bx = (n >> (i * 4)) % 13
    const by = 2 + ((n >> (i * 4 + 2)) % 11)
    p(x + bx, y + by, 1, 2, 'G')
    p(x + bx + 1, y + by + 1, 1, 1, 'G')
    p(x + bx + 2, y + by, 1, 2, 'G')
  }
  // Corner ticks keep the tile grid just visible.
  p(x, y, 1, 1, 'G')
}

function flower(p, x, y, col, row, frame) {
  grass(p, x, y, col, row)
  for (const [fx, fy, petal] of [[2, 3, 'r'], [9, 8, 'w']]) {
    const sway = frame
    p(x + fx + 2, y + fy + 4, 1, 3, 'e')
    p(x + fx + 1 + sway, y + fy, 3, 5, petal)
    p(x + fx + sway, y + fy + 1, 5, 3, petal)
    p(x + fx + 2 + sway, y + fy + 2, 1, 1, 'Y')
  }
}

/** The front half is drawn again over anyone standing in it. */
export function tallGrass(p, x, y, frontOnly = false) {
  if (!frontOnly) p(x, y, 16, 16, 'G')
  for (const base of frontOnly ? [15] : [7, 15]) {
    for (let i = 0; i < 4; i++) {
      const bx = x + i * 4
      p(bx, y + base - 4, 1, 5, 'e')
      p(bx + 1, y + base - 6, 1, 7, 'g')
      p(bx + 2, y + base - 5, 1, 6, 'G')
      p(bx + 3, y + base - 3, 1, 4, 'e')
    }
  }
}

function edges(same, col, row) {
  return { n: !same(col, row - 1), s: !same(col, row + 1), w: !same(col - 1, row), e: !same(col + 1, row) }
}

function corners(p, x, y, open, letter) {
  if (open.n && open.w) p(x, y, 2, 2, letter)
  if (open.n && open.e) p(x + 14, y, 2, 2, letter)
  if (open.s && open.w) p(x, y + 14, 2, 2, letter)
  if (open.s && open.e) p(x + 14, y + 14, 2, 2, letter)
}

// Grass left showing on each row of a rounded shore corner, from the outside in.
const SHORE = [7, 5, 3, 2, 2, 1, 1]

function shoreCorners(p, x, y, open) {
  SHORE.forEach((cut, i) => {
    for (const [isOpen, row] of [[open.n, y + i], [open.s, y + 15 - i]]) {
      if (isOpen && open.w) { p(x, row, cut + 2, 1, 'P'); p(x, row, cut, 1, 'g') }
      if (isOpen && open.e) { p(x + 14 - cut, row, cut + 2, 1, 'P'); p(x + 16 - cut, row, cut, 1, 'g') }
    }
  })
}

function path(p, x, y, col, row, open) {
  p(x, y, 16, 16, 'p')
  const n = noise(row, col)
  p(x + 3 + (n % 8), y + 4 + ((n >> 3) % 8), 2, 1, 'P')
  p(x + 2 + ((n >> 5) % 10), y + 10 + ((n >> 7) % 4), 1, 1, 'P')
  if (open.n) p(x, y, 16, 2, 'P')
  if (open.s) p(x, y + 15, 16, 1, 'P')
  if (open.w) p(x, y, 1, 16, 'P')
  if (open.e) p(x + 15, y, 1, 16, 'P')
  corners(p, x, y, open, 'g')
}

function water(p, x, y, col, row, open, frame) {
  p(x, y, 16, 16, 'b')
  const shift = (frame * 3 + noise(col, row)) % 6
  p(x + 2 + shift, y + 6, 5, 1, 'w')
  p(x + 8 - shift, y + 12, 4, 1, 'B')
  if (open.w) { p(x, y, 2, 16, 'P'); p(x + 2, y, 1, 16, 'w') }
  if (open.e) { p(x + 14, y, 2, 16, 'P'); p(x + 13, y, 1, 16, 'w') }
  if (open.s) { p(x, y + 14, 16, 2, 'P'); p(x, y + 13, 16, 1, 'w') }
  if (open.n) { p(x, y, 16, 2, 'P'); p(x, y + 2, 16, 3, 'N'); p(x, y + 5, 16, 1, 'B') }
  shoreCorners(p, x, y, open)
}

/** Paints a whole map's ground once per animation frame, so each game frame only copies it. */
export function paintGround(map, frame) {
  const canvas = makeCanvas(map.width * TILE, map.height * TILE)
  const p = brush(canvas.getContext('2d'))
  const isKind = (kind) => (col, row) => map.tile(col, row) === kind
  for (let row = 0; row < map.height; row++) {
    for (let col = 0; col < map.width; col++) {
      const [x, y] = [col * TILE, row * TILE]
      const kind = map.tile(col, row)
      if (kind === '=') path(p, x, y, col, row, edges(isKind('='), col, row))
      else if (kind === '~') water(p, x, y, col, row, edges(isKind('~'), col, row), frame)
      else if (kind === ',') tallGrass(p, x, y)
      else if (kind === 'f') flower(p, x, y, col, row, frame)
      else grass(p, x, y, col, row)
    }
  }
  return canvas
}
