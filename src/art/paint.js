import { parseGrid } from './grid.js'
import { palette } from './palette.js'

export function makeCanvas(w, h) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  return canvas
}

/** Returns p(x, y, w, h, letter), which fills a rectangle with a palette colour. */
export const brush = (ctx) => (x, y, w, h, letter) => {
  ctx.fillStyle = palette[letter]
  ctx.fillRect(x, y, w, h)
}

export function disc(p, cx, cy, r, letter) {
  for (let y = -r; y <= r; y++) {
    const half = Math.round(Math.sqrt(r * r - y * y))
    if (half > 0) p(cx - half, cy + y, half * 2, 1, letter)
  }
}

/** Turns a text grid into a canvas, optionally mirrored left to right. */
export function spriteFrom(grid, mirror = false) {
  const rows = parseGrid(grid)
  const canvas = makeCanvas(rows[0].length, rows.length)
  const p = brush(canvas.getContext('2d'))
  rows.forEach((row, y) => {
    ;[...row].forEach((letter, x) => letter !== '.' && p(mirror ? row.length - 1 - x : x, y, 1, 1, letter))
  })
  return canvas
}
