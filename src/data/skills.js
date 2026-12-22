// `usedIn` holds project or experience ids, so each skill can point at the work behind it.
export const skillGroups = [
  {
    name: 'Languages and web',
    skills: [
      { name: 'React.js', usedIn: ['nmdc', 'noqueue', 'nodrobe'] },
      { name: 'Django', usedIn: ['nmdc'] },
      { name: 'REST APIs', usedIn: ['nmdc'] },
      { name: 'Python', usedIn: ['nmdc', 'repinspect'] },
      { name: 'SQL', usedIn: ['nmdc', 'repinspect'] },
      { name: 'JavaScript', usedIn: [] },
      { name: 'HTML/CSS', usedIn: [] },
      { name: 'Java', usedIn: [] },
      { name: 'C/C++', usedIn: [] },
    ],
  },
  {
    name: 'Data and tools',
    skills: [
      { name: 'PostgreSQL', usedIn: ['nmdc', 'repinspect'] },
      { name: 'SQLite', usedIn: ['nmdc'] },
      { name: 'Docker', usedIn: ['nmdc', 'repinspect'] },
      { name: 'Postman', usedIn: ['nmdc'] },
      { name: 'Git', usedIn: [] },
      { name: 'GitHub', usedIn: [] },
    ],
  },
  { name: 'Other', skills: [{ name: 'Network infrastructure', usedIn: ['bilfinger'] }] },
]

export const spokenLanguages = ['English (fluent)', 'Malayalam (native)', 'Hindi', 'Arabic (elementary)']
