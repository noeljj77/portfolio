import { expect, test } from 'vitest'
import { experience } from './experience.js'
import { party } from './party.js'
import { projects, STATUSES } from './projects.js'
import { skillGroups } from './skills.js'

test.each(projects)('$name has every field and valid links', (project) => {
  for (const field of ['id', 'name', 'role', 'summary', 'hardest']) expect(project[field]).toBeTruthy()
  expect(STATUSES).toContain(project.status)
  expect(project.stack.length).toBeGreaterThan(0)
  expect(project.links.map((link) => link.label)).toContain('Code')
  for (const link of project.links) expect(new URL(link.url).protocol).toBe('https:')
})

test('project and experience ids are unique', () => {
  const ids = [...projects, ...experience].map((item) => item.id)
  expect(new Set(ids).size).toBe(ids.length)
})

test('every skill points at work that exists', () => {
  const ids = [...projects, ...experience].map((item) => item.id)
  for (const { skills } of skillGroups) for (const { usedIn } of skills) for (const id of usedIn) expect(ids).toContain(id)
})

test('every project has its own Pokémon', () => {
  expect(Object.keys(party).sort()).toEqual(projects.map((project) => project.id).sort())
  expect(new Set(Object.values(party).map(({ dex }) => dex)).size).toBe(projects.length)
})
