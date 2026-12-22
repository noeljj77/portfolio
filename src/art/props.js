import { brush, disc, makeCanvas } from './paint.js'

const draw = (w, h, paint) => {
  const canvas = makeCanvas(w, h)
  paint(brush(canvas.getContext('2d')))
  return canvas
}

/** Round tree, two tiles wide. */
export const tree = () =>
  draw(32, 38, (p) => {
    p(12, 27, 8, 10, 'k')
    p(13, 27, 6, 9, 'n')
    p(16, 27, 3, 9, 'N')
    disc(p, 16, 16, 15, 'k')
    disc(p, 16, 16, 14, 'e')
    disc(p, 15, 14, 12, 'G')
    disc(p, 13, 11, 7, 'g')
    for (const [x, y] of [[20, 9], [23, 15], [18, 19], [11, 21], [6, 17], [25, 20]]) {
      p(x, y, 3, 1, 'e')
      p(x + 1, y - 1, 1, 1, 'e')
    }
    for (const [x, y] of [[9, 8], [14, 6], [16, 12], [10, 14]]) p(x, y, 2, 1, 'G')
  })

/** Noel's house: five tiles wide, with a roof that rises above its top row. */
export const house = () =>
  draw(84, 72, (p) => {
    // Chimney
    p(59, 0, 12, 20, 'k')
    p(60, 3, 10, 16, 'R')
    p(60, 1, 10, 2, 'c')
    p(66, 6, 3, 1, 'r')
    p(61, 10, 3, 1, 'r')
    // Roof
    for (let y = 6; y < 42; y++) {
      const inset = Math.max(0, Math.round(11 - (y - 6) * 0.36))
      p(inset, y, 84 - inset * 2, 1, 'k')
      if (y > 7) p(inset + 1, y, 82 - inset * 2, 1, (y - 6) % 7 === 0 ? 'R' : 'r')
      if (y > 7 && (y - 6) % 7 !== 0) {
        const row = Math.floor((y - 6) / 7)
        for (let x = inset + 4 + (row % 2) * 5; x < 80 - inset; x += 10) p(x, y, 1, 1, 'R')
      }
    }
    p(12, 8, 46, 1, 'y')
    p(0, 40, 84, 3, 'k')
    p(1, 40, 82, 2, 'R')
    // Walls
    p(4, 43, 76, 29, 'k')
    p(5, 43, 74, 28, 'w')
    p(5, 43, 74, 3, 'C')
    p(5, 66, 74, 5, 'C')
    for (let x = 9; x < 78; x += 10) p(x, 66, 1, 5, 'd')
    p(5, 66, 74, 1, 'd')
    // Door
    p(34, 48, 16, 24, 'k')
    p(35, 49, 14, 22, 'n')
    p(37, 51, 10, 6, 'N')
    p(38, 52, 8, 4, 'y')
    p(37, 60, 4, 9, 'N')
    p(43, 60, 4, 9, 'N')
    p(46, 58, 2, 2, 'y')
    // Windows with flower boxes
    for (const x of [12, 56]) {
      p(x, 48, 16, 12, 'k')
      p(x + 1, 49, 14, 10, 'b')
      p(x + 7, 49, 2, 10, 'w')
      p(x + 2, 51, 3, 1, 'w')
      p(x + 2, 52, 2, 1, 'w')
      p(x + 10, 51, 3, 1, 'w')
      p(x - 1, 60, 18, 5, 'k')
      p(x, 61, 16, 3, 'n')
      p(x, 58, 16, 3, 'e')
      for (let i = 1; i < 16; i += 5) p(x + i, 57, 2, 2, i === 6 ? 'y' : 'r')
    }
  })

export const sign = () =>
  draw(16, 16, (p) => {
    p(6, 9, 4, 7, 'k')
    p(7, 9, 2, 6, 'N')
    p(1, 1, 14, 10, 'k')
    p(2, 2, 12, 8, 'n')
    p(2, 2, 12, 1, 'P')
    p(4, 4, 8, 1, 'N')
    p(4, 6, 6, 1, 'N')
    p(2, 9, 12, 1, 'N')
  })

/** Striped barrier for roads that aren't open yet. */
export const barrier = () =>
  draw(16, 16, (p) => {
    p(2, 5, 3, 11, 'k')
    p(11, 5, 3, 11, 'k')
    p(0, 3, 16, 7, 'k')
    p(0, 4, 16, 5, 'y')
    for (let x = 0; x < 16; x += 8) for (let i = 0; i < 5; i++) p(x + 4 - i, 4 + i, 3, 1, 'k')
  })
