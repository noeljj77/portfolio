import { useSyncExternalStore } from 'react'

const subscribe = (notify) => {
  window.addEventListener('hashchange', notify)
  return () => window.removeEventListener('hashchange', notify)
}

export const parseHash = (hash) => hash.replace(/^#?\/?/, '').split('/').filter(Boolean)

/** Current hash route as segments: '#/quick/skills' becomes ['quick', 'skills']. */
export function useRoute() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  return parseHash(hash)
}
