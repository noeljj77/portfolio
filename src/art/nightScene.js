// The night lake behind the hero. Each layer is painted on its own canvas so they can move apart on scroll.
const SKY = ['#05080f', '#070d17', '#0a1420', '#0d1d2c', '#11283a', '#163649']
// Tall screens put the lake lower, which leaves the top half clear for text.
const horizonOf = (w, h) => Math.round(h * (w > h ? 0.68 : 0.8))

export const moonAt = (w, h) => (w > h ? { x: Math.round(w * 0.72), y: Math.round(h * 0.33), r: Math.round(h * 0.17) } : { x: Math.round(w * 0.68), y: Math.round(h * 0.64), r: Math.round(Math.min(w * 0.2, h * 0.1)) })

const hash = (n) => {
  const x = Math.sin(n * 127.1) * 43758.5453
  return x - Math.floor(x)
}

function disc(p, cx, cy, r, colour) {
  for (let y = -r; y <= r; y++) {
    const half = Math.round(Math.sqrt(r * r - y * y))
    p(cx - half, cy + y, half * 2, 1, colour)
  }
}

export function sky(p, w, h) {
  const band = Math.ceil(horizonOf(w, h) / SKY.length) + 1
  SKY.forEach((colour, i) => {
    p(0, i * band, w, band, colour)
    if (i) for (let x = 0; x < w; x += 2) { p(x, i * band - 1, 1, 1, colour); p(x + 1, i * band, 1, 1, SKY[i - 1]) }
  })
  for (let i = 0; i < w / 3; i++) {
    const [x, y] = [Math.floor(hash(i) * w), Math.floor(hash(i + 500) * h * 0.55)]
    p(x, y, 1, 1, ['#8fa9b8', '#4c6475', '#dfe9ec'][i % 3])
    if (i % 17 === 0) { p(x - 1, y, 3, 1, '#8fa9b8'); p(x, y - 1, 1, 3, '#8fa9b8'); p(x, y, 1, 1, '#ffffff') }
  }
  const moon = moonAt(w, h)
  disc(p, moon.x, moon.y, moon.r + 5, '#10202f')
  disc(p, moon.x, moon.y, moon.r + 2, '#1a3143')
  disc(p, moon.x, moon.y, moon.r, '#cfd9cf')
  disc(p, moon.x - 2, moon.y - 2, moon.r - 3, '#eef1dd')
  for (const [dx, dy, size] of [[-0.4, -0.3, 0.2], [0.25, 0.1, 0.26], [-0.15, 0.5, 0.15], [0.35, -0.45, 0.12]]) {
    disc(p, Math.round(moon.x + dx * moon.r), Math.round(moon.y + dy * moon.r), Math.max(1, Math.round(size * moon.r)), '#d3dac8')
  }
}

export function mountains(p, w, h) {
  const base = horizonOf(w, h)
  for (let x = 0; x < w; x++) {
    const far = Math.round(h * 0.13 + Math.sin(x / 31) * h * 0.05 + Math.sin(x / 12 + 2) * h * 0.018 + Math.abs(((x * 0.6) % 26) - 13) * 0.5)
    p(x, base - far, 1, far, '#0f2233')
    p(x, base - far, 1, 1, '#23435a')
  }
  for (let i = 0; i < w / 5; i++) {
    const x = Math.floor(i * 5 + hash(i) * 4)
    const tall = Math.round(h * (0.04 + hash(i + 90) * 0.045))
    for (let y = 0; y < tall; y++) {
      const half = Math.floor(((y % 4) + y / 2) / 2.4)
      p(x - half, base - tall + y, half * 2 + 1, 1, '#091521')
    }
  }
  p(0, base - 2, w, 2, '#091521')
}

export function lake(p, w, h, t) {
  const top = horizonOf(w, h)
  const moon = moonAt(w, h)
  p(0, top, w, h - top, '#0c1f2e')
  p(0, top, w, 1, '#2a5168')
  for (let y = top + 3, row = 0; y < h; y += 3, row++) {
    for (let i = 0; i < w / 26; i++) {
      const x = Math.floor((hash(i + row * 31) * w + (row % 2 ? t : -t) * 0.5 + w) % w)
      p(x, y, 3 + row / 2, 1, row % 3 ? '#143247' : '#1b425a')
    }
    const wide = Math.round(moon.r * (1.1 - row * 0.05) * (0.7 + hash(row + Math.floor(t / 3)) * 0.5))
    if (wide > 1) p(moon.x - wide, y - 1, wide * 2, 1, row % 2 ? '#7f9aa0' : '#c5d1c6')
  }
}

export function shore(p, w, h) {
  const top = h - 16
  for (let x = 0; x < w; x++) {
    const lift = Math.round(Math.sin(x / 40) * 2 + Math.sin(x / 9) * 0.8)
    p(x, top - lift, 1, 20 + lift, '#0a1117')
    if (hash(x) > 0.55) p(x, top - lift - 1 - Math.round(hash(x + 7) * 3), 1, 4, '#0a1117')
  }
}
