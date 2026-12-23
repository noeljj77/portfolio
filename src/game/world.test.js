import { describe, expect, test } from 'vitest'
import { projects } from '../data/projects.js'
import { maps } from './maps.js'
import { createWorld, DIRECTIONS, facingEntity, reachableTiles, STEPS_PER_TILE, stepWorld } from './world.js'

const run = (world, direction, steps) => {
  for (let i = 0; i < steps; i++) stepWorld(world, direction)
}

describe.each(Object.entries(maps))('%s map', (_, map) => {
  test('has rows of equal width', () => {
    for (let y = 0; y < map.height; y++) expect(map.tile(map.width - 1, y)).toBeDefined()
    expect(map.tile(map.width, 0)).toBeUndefined()
  })

  test('starts the player on open ground', () => {
    expect(map.isSolid(map.spawn.x, map.spawn.y)).toBe(false)
  })

  test('everything with something to say can be reached', () => {
    const reachable = reachableTiles(map)
    for (const { id, x, y, w = 1 } of map.entities.filter((e) => !e.passive)) {
      const beside = Object.values(DIRECTIONS).some((d) => reachable.has(`${x + d.x},${y + d.y}`) || reachable.has(`${x + w - 1 + d.x},${y + d.y}`))
      expect(beside, id).toBe(true)
    }
  })
})

describe('Port Main', () => {
  test('every project has its Pokémon in town', () => {
    const opens = maps.port.entities.filter((e) => e.kind === 'pokemon' && e.opens).map((e) => e.opens)
    expect(opens.sort()).toEqual(projects.map(({ id }) => id).sort())
  })

  test('Snorlax blocks the whole south road', () => {
    const reachable = reachableTiles(maps.port)
    expect(reachable.has('8,16')).toBe(true)
    expect(reachable.has('8,18')).toBe(false)
    expect(reachable.has('9,18')).toBe(false)
  })
})

describe('walking', () => {
  test('a held direction moves whole tiles', () => {
    const world = createWorld(maps.port)
    run(world, 'down', STEPS_PER_TILE + 1)
    run(world, null, STEPS_PER_TILE)
    expect([world.player.x, world.player.y]).toEqual([maps.port.spawn.x, maps.port.spawn.y + 2])
    expect(world.player.moving).toBe(false)
  })

  test('a quick tap turns without walking', () => {
    const world = createWorld(maps.port)
    run(world, 'left', 3)
    run(world, null, 20)
    expect(world.player).toMatchObject({ ...maps.port.spawn, facing: 'left' })
  })

  test('solid tiles stop the player, who then faces them', () => {
    const world = createWorld(maps.port)
    run(world, 'up', 200)
    expect(world.player).toMatchObject({ x: 7, y: 7, facing: 'up' })
    expect(facingEntity(world).id).toBe('house-door')
  })
})
