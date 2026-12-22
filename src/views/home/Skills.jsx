import { experience } from '../../data/experience.js'
import { projects } from '../../data/projects.js'
import { skillGroups, spokenLanguages } from '../../data/skills.js'
import { useReveal } from '../../scroll.js'
import './Skills.css'

const work = Object.fromEntries([
  ...projects.map(({ id, name }) => [id, { name, href: `#/project-${id}` }]),
  ...experience.map(({ id, short }) => [id, { name: short, href: `#/job-${id}` }]),
])
const [languages, tools, other] = skillGroups

export default function Skills() {
  const ref = useReveal()
  return (
    <section className="skills-menu" id="skills" tabIndex={-1} ref={ref} aria-labelledby="skills-title">
      <h2 id="skills-title">Skills</h2>
      <div className="moves">
        <Moves group={languages} />
        <Moves group={{ name: 'Data, tools and networks', skills: [...tools.skills, ...other.skills] }} />
      </div>
      <p className="spoken"><strong>I speak</strong> {spokenLanguages.join(', ')}</p>
    </section>
  )
}

function Moves({ group }) {
  return (
    <div>
      <h3>{group.name}</h3>
      <ul>
        {group.skills.map(({ name, usedIn }, i) => (
          <li key={name} style={{ '--i': i }}>
            <span>{name}</span>
            {usedIn.length > 0 && <span className="used-in">{usedIn.map((id) => <a key={id} href={work[id].href}>{work[id].name}</a>)}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}
