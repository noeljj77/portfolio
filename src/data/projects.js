// Same repos, in the same order, as the pins on github.com/noeljj77.
export const STATUSES = ['Live', 'Complete', 'In progress']

export const projects = [
  {
    id: 'noqueue',
    name: 'NoQueue',
    status: 'Live',
    role: 'Solo project',
    summary:
      'A private library for films, series and anime in any language. Track down to the episode, search by description, and share a shelf with a link.',
    hardest: 'Keeping every title private, followers-only or public, with the rules enforced by the database itself.',
    stack: ['React', 'TypeScript', 'Supabase'],
    links: [
      { label: 'Open site', url: 'https://no-queue-omega.vercel.app' },
      { label: 'Code', url: 'https://github.com/noeljj77/NoQueue' },
    ],
  },
  {
    id: 'silhoudex',
    name: 'SilhouDex',
    status: 'Live',
    role: 'Solo project',
    summary:
      'A daily guessing game: name the creature as its silhouette melts into view. Has clues, streaks and achievements.',
    hardest: 'Giving everyone the same daily answer without a game server. A fixed list and the UTC date decide it.',
    stack: ['React', 'TypeScript', 'Firebase'],
    links: [
      { label: 'Play', url: 'https://noeljj77.github.io/SilhouDex/' },
      { label: 'Code', url: 'https://github.com/noeljj77/SilhouDex' },
    ],
  },
  {
    id: 'repinspect',
    name: 'RepInspect',
    status: 'In progress',
    role: 'Solo project',
    summary: 'Analyses a GitHub repo, answers questions about its code, then runs practice interviews based on it.',
    hardest: 'Backing each answer with the exact lines of code it relies on.',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker'],
    links: [{ label: 'Code', url: 'https://github.com/noeljj77/RepInspect' }],
  },
  {
    id: 'nodrobe',
    name: 'NoDrobe',
    status: 'Live',
    role: 'Solo project',
    summary:
      'A wardrobe and outfit planner for iPhone. Photograph your clothes, get outfit ideas from what you own, and pack for trips.',
    hardest: "Removing photo backgrounds on the phone itself, within an iPhone's memory limits.",
    stack: ['React 19', 'TypeScript', 'Supabase', 'ONNX Runtime'],
    links: [
      { label: 'Open app', url: 'https://no-drobe.vercel.app' },
      { label: 'Code', url: 'https://github.com/noeljj77/NoDrobe' },
    ],
  },
  {
    id: 'nodues',
    name: 'NoDues',
    status: 'In progress',
    role: 'Solo project',
    summary:
      'Scan a restaurant bill, tap who had what, and send each friend an exact UPI request. Bills are read on your phone, and it works offline.',
    hardest: 'Making every split add up to the exact paisa.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind', 'Dexie'],
    links: [
      { label: 'Try demo', url: 'https://no-dues-two.vercel.app' },
      { label: 'Code', url: 'https://github.com/noeljj77/NoDues' },
    ],
  },
  {
    id: 'nowave',
    name: 'NoWave',
    status: 'Live',
    role: 'Solo project',
    summary:
      'A lightweight native Spotify player for Windows, about 12 MB on disk. Needs Spotify Premium. Not affiliated with Spotify.',
    hardest: "Closing Spotify's Soloist engine cleanly, even though it has no shutdown command.",
    stack: ['Rust', 'egui'],
    links: [
      { label: 'Download', url: 'https://github.com/noeljj77/NoWave/releases/latest' },
      { label: 'Code', url: 'https://github.com/noeljj77/NoWave' },
    ],
  },
]
