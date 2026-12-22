import { useEffect } from 'react'
import { icons } from '../art/icons.js'
import HarbourCanvas from '../components/HarbourCanvas.jsx'
import Sprite from '../components/Sprite.jsx'
import { education, schooling } from '../data/education.js'
import { experience } from '../data/experience.js'
import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import { skillGroups, spokenLanguages } from '../data/skills.js'
import './QuickView.css'

const SECTIONS = [
  { id: 'about', title: 'About', icon: icons.house, Body: About },
  { id: 'skills', title: 'Skills', icon: icons.lab, Body: Skills },
  { id: 'experience', title: 'Experience', icon: icons.harbour, Body: Experience },
  { id: 'projects', title: 'Projects', icon: icons.hall, Body: Projects },
  { id: 'education', title: 'Education', icon: icons.academy, Body: Education },
  { id: 'contact', title: 'Contact', icon: icons.tower, Body: Contact },
]

const work = Object.fromEntries([
  ...projects.map(({ id, name }) => [id, { name, section: `project-${id}` }]),
  ...experience.map(({ id, short }) => [id, { name: short, section: `job-${id}` }]),
])

export default function QuickView({ target }) {
  useEffect(() => {
    document.title = `Quick View | ${profile.name}`
  }, [])

  // '#/quick/projects' scrolls to that part and moves focus with it.
  useEffect(() => {
    const element = target && document.getElementById(target)
    if (!element) return
    element.scrollIntoView()
    element.focus({ preventScroll: true })
  }, [target])

  return (
    <div className="quick">
      <a className="skip" href="#/quick/about">Skip to content</a>
      <header className="quick-head">
        <div className="wrap">
          <h1>{profile.name}</h1>
          <p>{profile.role}</p>
          <ul className="actions">
            <li><a className="button primary" href={profile.resume} download>Download résumé</a></li>
            <li><a className="button" href="#/quick/projects">See projects</a></li>
            <li><a className="button" href={`mailto:${profile.email}`}>Email me</a></li>
          </ul>
        </div>
        <div className="strip"><HarbourCanvas /></div>
      </header>
      <nav className="quick-nav" aria-label="Sections">
        <ul className="wrap">
          <li><a href="#/">Title screen</a></li>
          {SECTIONS.map(({ id, title }) => <li key={id}><a href={`#/quick/${id}`}>{title}</a></li>)}
        </ul>
      </nav>
      <main className="wrap">
        {SECTIONS.map(({ id, title, icon, Body }) => (
          <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}><Sprite grid={icon} />{title}</h2>
            <Body />
          </section>
        ))}
      </main>
    </div>
  )
}

function About() {
  return <p className="lead">{profile.about}</p>
}

function Skills() {
  return (
    <div className="skills">
      {skillGroups.map((group) => (
        <div key={group.name}>
          <h3>{group.name}</h3>
          <ul>
            {group.skills.map(({ name, usedIn }) => (
              <li key={name}>
                <strong>{name}</strong>
                {usedIn.length > 0 && (
                  <span className="used">
                    {' '}used in{' '}
                    {usedIn.map((id, i) => (
                      <span key={id}>{i > 0 && ', '}<a href={`#/quick/${work[id].section}`}>{work[id].name}</a></span>
                    ))}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div>
        <h3>Spoken</h3>
        <ul>{spokenLanguages.map((language) => <li key={language}>{language}</li>)}</ul>
      </div>
    </div>
  )
}

function Experience() {
  return experience.map((job) => (
    <article key={job.id} id={`job-${job.id}`} tabIndex={-1} className="job">
      <h3>{job.role}</h3>
      <p className="meta">{job.company}, {job.location}<br />{job.dates}</p>
      <ul className="bullets">{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
    </article>
  ))
}

function Projects() {
  return (
    <div className="projects">
      {projects.map((project) => (
        <article key={project.id} id={`project-${project.id}`} tabIndex={-1} className="box project">
          <h3>{project.name}</h3>
          <p className="meta">
            <span className="status" data-status={project.status}>{project.status}</span> {project.role}
          </p>
          <p>{project.summary}</p>
          <p><strong>Hardest problem:</strong> {project.hardest}</p>
          <p className="stack"><strong>Built with:</strong> {project.stack.join(', ')}</p>
          <ul className="links">
            {project.links.map(({ label, url }) => (
              <li key={url}><a href={url} aria-label={`${label}: ${project.name}`}>{label}</a></li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

function Education() {
  return (
    <>
      {education.map((item) => (
        <article key={item.title}>
          <h3>{item.title}</h3>
          <p className="meta">{item.school}<br />{item.dates}</p>
          <p><strong>{item.result}</strong></p>
        </article>
      ))}
      <p className="small">{schooling.school}: {schooling.results.join(', ')}</p>
    </>
  )
}

function Contact() {
  return (
    <>
      <p className="lead">{profile.contactLine}</p>
      <ul className="contact">
        <li>Email: <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
        <li>GitHub: <a href={profile.github}>github.com/noeljj77</a></li>
        <li>LinkedIn: <a href={profile.linkedin}>linkedin.com/in/noel-john-jacob</a></li>
        <li>Résumé: <a href={profile.resume} download>Download PDF</a></li>
      </ul>
    </>
  )
}
