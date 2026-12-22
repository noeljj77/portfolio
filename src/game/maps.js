// Map key: T tree, H building, D door, ~ water, = path, ',' tall grass, f flowers, '.' grass.
// Trees are two tiles square, so T blocks start on even columns and rows.
const SOLID = new Set(['T', 'H', 'D', '~', undefined])

const port = `
TTTTTTTTTTTTTTTTTTTTTTTT
TTTTTTTTTTTTTTTTTTTTTTTT
TT....................TT
TT...HHHHH.....f......TT
TT.f.HHHHH...~~~~~~~..TT
TT...HHHHH...~~~~~~~..TT
TT...HHDHH...~~~~~~~..TT
TT.f...=..f..~~~~~~~f.TT
TT.....=..............TT
TT.================...TT
TT.================...TT
TT......==....,,,,,,..TT
TT..f...==....,,,,,,..TT
TT......==.f..,,,,,,..TT
TT.f....==....,,,,,,f.TT
TT......==............TT
TTTTTTTT==TTTTTTTTTTTTTT
TTTTTTTT==TTTTTTTTTTTTTT`

export const maps = {
  port: defineMap(port, {
    spawn: { x: 7, y: 8, facing: 'down' },
    entities: [
      { id: 'house', kind: 'house', x: 5, y: 3, w: 5, h: 4, passive: true },
      {
        id: 'house-door', x: 7, y: 6,
        text: ["Noel's house.", 'The door is freshly painted. It opens in the next build.'],
      },
      { id: 'house-sign', kind: 'sign', x: 4, y: 7, text: ["NOEL'S HOUSE", 'About me, a desk and a suspicious amount of cable.'] },
      { id: 'duebird', kind: 'creature', creature: 'nodues', x: 12, y: 8, text: ['A wild receipt flutters over.', "It's a DUEBIRD!"], opens: 'nodues' },
      { id: 'road-sign', kind: 'sign', x: 10, y: 15, text: ['PORT MAIN, SOUTH ROAD', 'Closed while the rest of the town compiles.'] },
      { id: 'barrier-west', kind: 'barrier', x: 8, y: 16, text: ['The road ahead is still a pull request.'] },
      { id: 'barrier-east', kind: 'barrier', x: 9, y: 16, text: ['The road ahead is still a pull request.'] },
    ],
  }),
}

function defineMap(grid, { spawn, entities }) {
  const rows = grid.trim().split('\n')
  const tile = (x, y) => rows[y]?.[x]
  const entityAt = (x, y) => entities.find((e) => !e.passive && e.x === x && e.y === y)
  return {
    width: rows[0].length,
    height: rows.length,
    spawn,
    entities,
    tile,
    entityAt,
    isSolid: (x, y) => SOLID.has(tile(x, y)) || Boolean(entityAt(x, y)),
  }
}
