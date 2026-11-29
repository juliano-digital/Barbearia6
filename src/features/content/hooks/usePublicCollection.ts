import { useEffect, useState } from 'react'
import {
  demoPublicContent,
  listPublicItems,
  type PublicCollection,
  type PublicListing,
} from '@/data/publicContent'

export type CollectionState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'empty' }
  | { status: 'ready'; items: PublicListing[] }

export function usePublicCollection(collection: PublicCollection) {
  const [result, setResult] = useState<{
    key: string
    state: CollectionState
  }>({ key: '', state: { status: 'loading' } })
  const [attempt, setAttempt] = useState(0)
  const key = `${collection}:${attempt}`

  useEffect(() => {
    let active = true

    listPublicItems(collection)
      .then((items) => {
        if (!active) return
        setResult({
          key,
          state: items.length > 0 ? { status: 'ready', items } : { status: 'empty' },
        })
      })
      .catch((error: unknown) => {
        console.error(`Failed to load public ${collection}.`, error)
        if (active) setResult({ key, state: { status: 'error' } })
      })

    return () => {
      active = false
    }
  }, [collection, key])

  const state = result.key === key ? result.state : ({ status: 'loading' } as const)

  return {
    state,
    retry: () => setAttempt((value) => value + 1),
    source: demoPublicContent.source,
  }
}
