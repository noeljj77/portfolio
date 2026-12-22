import { lazy, Suspense } from 'react'
import { useRoute } from './useRoute.js'
import NotFound from './views/NotFound.jsx'
import QuickView from './views/QuickView.jsx'
import Title from './views/Title.jsx'

// Loaded on demand, so Quick View stays small.
const Adventure = lazy(() => import('./views/Adventure.jsx'))

export default function App() {
  const [page, target] = useRoute()
  if (!page) return <Title />
  if (page === 'quick') return <QuickView target={target} />
  if (page === 'play') return <Suspense fallback={null}><Adventure /></Suspense>
  return <NotFound />
}
