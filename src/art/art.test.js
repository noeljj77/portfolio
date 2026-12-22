import { expect, test } from 'vitest'
import { creatures } from './creatures.js'
import { gridPaths, parseGrid } from './grid.js'
import { icons } from './icons.js'
import { palette } from './palette.js'
import { player } from './player.js'
import { trainer } from './trainer.js'

const sprites = [
  ['trainer portrait', trainer, 38, 65],
  ...Object.entries(icons).map(([name, grid]) => [`${name} icon`, grid, 16, 16]),
  ...Object.values(creatures).map(({ name, grid }) => [name, grid, 24, 24]),
  ...Object.entries(player).flatMap(([facing, frames]) =>
    Object.entries(frames).map(([frame, grid]) => [`player ${facing} ${frame}`, grid, 16, 20]),
  ),
]

test.each(sprites)('%s has the right size and known colours', (_, grid, width, height) => {
  const rows = parseGrid(grid)
  expect(rows).toHaveLength(height)
  for (const row of rows) expect(row, row).toHaveLength(width)
  for (const letter of Object.keys(gridPaths(grid))) expect(palette).toHaveProperty(letter)
})
