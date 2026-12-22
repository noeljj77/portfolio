import { useRoute } from './useRoute.js'
import NotFound from './views/NotFound.jsx'
import QuickView from './views/QuickView.jsx'
import Title from './views/Title.jsx'

export default function App() {
  const [page, target] = useRoute()
  if (!page) return <Title />
  if (page === 'quick') return <QuickView target={target} />
  return <NotFound />
}
