import { lazy, Suspense } from 'react'
import { experience } from './data/experience.js'
import { projects } from './data/projects.js'
import { useRoute } from './useRoute.js'
import Home from './views/home/Home.jsx'
import NotFound from './views/NotFound.jsx'

// Loaded on demand, so the main page stays small.
const Adventure = lazy(() => import('./views/Adventure.jsx'))
const QuickView = lazy(() => import('./views/QuickView.jsx'))
const Title = lazy(() => import('./views/Title.jsx'))

const HOME_PARTS = new Set([
  'top', 'projects', 'about', 'experience', 'skills', 'play-town', 'contact',
  ...projects.map(({ id }) => `project-${id}`),
  ...experience.map(({ id }) => `job-${id}`),
])

export default function App() {
  const [page, target] = useRoute()
  if (!page || HOME_PARTS.has(page)) return <Home target={page} />
  if (page === 'quick') return <Suspense fallback={null}><QuickView target={target} /></Suspense>
  if (page === 'game') return <Suspense fallback={null}><Title /></Suspense>
  if (page === 'play') return <Suspense fallback={null}><Adventure /></Suspense>
  return <NotFound />
}
