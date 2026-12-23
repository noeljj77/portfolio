import { party } from '../data/party.js'
import { projects } from '../data/projects.js'

// Map key: T tree, H building, D door, ~ water, = path, ',' tall grass, f flowers, '.' grass.
// Trees are two tiles square, so T blocks start on even columns and rows.
const SOLID = new Set(['T', 'H', 'D', '~', undefined])

const port = `
TTTTTTTTTTTTTTTTTTTTTTTTTT
TTTTTTTTTTTTTTTTTTTTTTTTTT
TT......................TT
TT...HHHHH....f.........TT
TT.f.HHHHH...~~~~~~~~...TT
TT...HHHHH...~~~~~~~~...TT
TT...HHDHH...~~~~~~~~...TT
TT.f...=..f..~~~~~~~~.f.TT
TT.....=................TT
TT.====================.TT
TT.====================.TT
TT......==..............TT
TT....f.==....,,,,,,,,..TT
TT......==.f..,,,,,,,,..TT
TT......==....,,,,,,,,..TT
TT.f....==....,,,,,,,,f.TT
TT......==..............TT
TT......==..............TT
TTTTTTTT==TTTTTTTTTTTTTTTT
TTTTTTTT==TTTTTTTTTTTTTTTT`

/** Where each project's Pokémon stands, and what happens when you walk up to it. */
const HOMES = {
  noqueue: { x: 21, y: 3, text: 'The air goes cold. DARKRAI is watching you.' },
  silhoudex: { x: 17, y: 13, text: "Who's that Pokémon? It's GENGAR!", hidden: true },
  repinspect: { x: 3, y: 13, text: 'DUSCLOPS stares at you with its one big eye.' },
  nodrobe: { x: 19, y: 5, text: 'GRENINJA stands on the water without a ripple.' },
  nodues: { x: 14, y: 7, text: 'SWAMPERT is cooling off in the pond.' },
  nowave: { x: 12, y: 16, text: 'INFERNAPE is keeping the field warm.' },
}

const projectPokemon = projects.map(({ id, name }) => {
  const { text, ...home } = HOMES[id]
  const { dex, accent } = party[id]
  return { id: `pokemon-${id}`, kind: 'pokemon', dex, accent, w: 2, ...home, text: [text, `It's looking after ${name}.`], opens: id }
})

export const maps = {
  port: defineMap(port, {
    spawn: { x: 7, y: 8, facing: 'down' },
    entities: [
      { id: 'house', kind: 'house', x: 5, y: 3, w: 5, h: 4, passive: true },
      { id: 'house-door', x: 7, y: 6, text: ["Noel's house. Nobody's home.", "There's a TRAINER CARD pinned to the door."], opens: 'card' },
      { id: 'house-sign', kind: 'sign', x: 4, y: 7, text: ["NOEL'S HOUSE", 'Check the door for a Trainer Card.'] },
      ...projectPokemon,
      { id: 'road-sign', kind: 'sign', x: 11, y: 11, text: ['PORT MAIN', 'Six Pokémon live here, one for each project. Talk to them all!'] },
      { id: 'snorlax', kind: 'pokemon', dex: 143, x: 8, y: 17, w: 2, text: ['SNORLAX is blocking the south road.', "It's fast asleep. The road isn't finished anyway."] },
    ],
  }),
}

function defineMap(grid, { spawn, entities }) {
  const rows = grid.trim().split('\n')
  const tile = (x, y) => rows[y]?.[x]
  const covers = (entity, x, y) => y === entity.y && x >= entity.x && x < entity.x + (entity.w ?? 1)
  const entityAt = (x, y) => entities.find((e) => !e.passive && covers(e, x, y))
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
