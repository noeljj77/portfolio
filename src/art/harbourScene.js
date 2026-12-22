// The title screen's animated harbour at night, drawn at low resolution and scaled up.
const SKY = ['#0a1117', '#0c1822', '#0f2130', '#122b3e', '#16374d', '#1b445c', '#22526b']
const STARS = [[12, 9], [41, 22], [73, 6], [98, 17], [131, 11], [160, 25], [188, 7], [221, 19], [260, 10], [301, 23], [340, 8]]

function drawSky(p, w, horizon) {
  const band = Math.ceil(horizon / SKY.length)
  SKY.forEach((colour, i) => {
    p(0, i * band, w, band, colour)
    if (i === 0) return
    // Two dithered rows soften each step between bands.
    for (let x = 0; x < w; x += 2) {
      p(x, i * band - 1, 1, 1, colour)
      p(x + 1, i * band, 1, 1, SKY[i - 1])
    }
  })
}

function drawTown(p, right, base, t) {
  const wall = '#0c1a26'
  const roof = '#060d14'
  const lit = '#f6cf65'
  // Signal tower
  const tx = right - 26
  p(tx + 3, base - 46, 4, 46, wall)
  p(tx, base - 48, 10, 3, roof)
  p(tx + 2, base - 53, 6, 5, t % 16 < 10 ? lit : '#7d7a55')
  p(tx + 1, base - 55, 8, 2, roof)
  p(tx + 1, base - 24, 8, 2, roof)
  // Houses: x offset, width, height
  for (const [x, w, h] of [[-120, 22, 15], [-94, 30, 21], [-60, 24, 16], [-12, 20, 14]]) {
    const left = right + x
    p(left, base - h, w, h, wall)
    for (let i = 0; i < 6; i++) p(left - 2 + i, base - h - i, w + 4 - i * 2, 1, roof)
    p(left + 4, base - h + 5, 4, 4, lit)
    p(left + w - 9, base - h + 5, 4, 4, x === -94 ? '#2c5368' : lit)
  }
  p(right - 136, base, 140, 3, roof)
  for (let x = -132; x < 0; x += 12) p(right + x, base + 3, 2, 6, roof)
}

function drawDredger(p, x, y) {
  const hull = '#060d14'
  p(x, y, 58, 5, hull)
  p(x + 2, y + 5, 54, 3, '#b4503f')
  p(x + 4, y + 8, 50, 1, hull)
  p(x + 6, y - 13, 13, 13, '#e6e3ac')
  p(x + 5, y - 15, 15, 2, hull)
  p(x + 8, y - 11, 3, 3, '#1f5a6c')
  p(x + 13, y - 11, 3, 3, '#1f5a6c')
  p(x + 24, y - 4, 20, 4, '#d9a441')
  p(x + 27, y - 6, 14, 2, '#d9a441')
  p(x + 48, y - 20, 2, 20, hull)
  for (let i = 0; i < 16; i++) p(x + 50 + i, y - 19 + i, 2, 2, hull)
  p(x + 65, y - 3, 1, 14, hull)
}

/** Paints one frame. `t` is a step counter that advances about eight times a second. */
export function drawHarbour(ctx, w, h, t) {
  const p = (x, y, pw, ph, colour) => {
    ctx.fillStyle = colour
    ctx.fillRect(Math.round(x), Math.round(y), pw, ph)
  }
  const horizon = Math.round(h * 0.7)
  drawSky(p, w, horizon)
  STARS.forEach(([x, y], i) => {
    if (x < w && y < horizon * 0.4) p(x, y, 1, 1, (t + i * 7) % 40 < 5 ? '#22526b' : '#e6e3ac')
  })

  const moon = Math.round(w * 0.34)
  for (let y = 0; y < 13; y++) {
    const half = Math.round(Math.sqrt(169 - y * y))
    p(moon - half, horizon - y - 1, half * 2, 1, '#e9ecd8')
  }

  p(0, horizon, w, h - horizon, '#0e2a3b')
  p(0, horizon, w, 1, '#3d7088')
  for (let y = horizon + 3, row = 0; y < h; y += 4, row++) {
    const drift = Math.floor(t / 3) * (row % 2 ? 1 : -1)
    for (let x = -20; x < w + 20; x += 23 + row * 2) {
      const px = ((((x + drift + row * 9) % (w + 20)) + w + 20) % (w + 20)) - 10
      p(px, y, 5 + (row % 3) * 2, 1, row % 2 ? '#1c475c' : '#143649')
    }
    const glint = Math.max(2, 20 - row * 2) + ((t + row) % 6 < 3 ? 2 : 0)
    p(moon - glint / 2, y - 1, glint, 1, '#b9c6bb')
  }

  drawTown(p, w - 4, horizon + 2, t)
  const bob = t % 16 < 8 ? 0 : 1
  const travel = w + 140
  drawDredger(p, ((w * 0.1 + t / 6) % travel) - 70, horizon + Math.round((h - horizon) * 0.4) + bob)
}
