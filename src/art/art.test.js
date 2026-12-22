import { expect, test } from 'vitest'
import { gridPaths, parseGrid } from './grid.js'
import { icons } from './icons.js'
import { palette } from './palette.js'

test.each(Object.entries(icons))('%s icon is 16x16 with known colours', (_, grid) => {
  const rows = parseGrid(grid)
  expect(rows).toHaveLength(16)
  for (const row of rows) expect(row).toHaveLength(16)
  for (const letter of Object.keys(gridPaths(grid))) expect(palette).toHaveProperty(letter)
})
