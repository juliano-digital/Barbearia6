import { useEffect, useState } from 'react'
import {
  demoPublicContent,
  getPublicItem,
  type PublicCollection,
  type PublicListing,
} from '@/data/publicContent'

export type RecordState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'not-found' }
  | { status: 'ready'; item: PublicListing }

export function usePublicRecord(collection: PublicCollection, slug: string) {
  const [result, setResult] = useState<{ key: string; state: RecordState }>({
    key: '',
    state: { status: 'loading' },
  })
  const [attempt, setAttempt] = useState(0)
  const key = `${collection}:${slug}:${attempt}`

  useEffect(() => {
    let active = true

    getPublicItem(collection, slug)
      .then((item) => {
        if (!active) return
        setResult({
          key,
          state: item ? { status: 'ready', item } : { status: 'not-found' },
        })
      })
      .catch((error: unknown) => {
        console.error(`Failed to load public ${collection} item.`, error)
        if (active) setResult({ key, state: { status: 'error' } })
      })

    return () => {
      active = false
    }
  }, [collection, slug, key])

  const state = result.key === key ? result.state : ({ status: 'loading' } as const)

  return {
    state,
    retry: () => setAttempt((value) => value + 1),
    source: demoPublicContent.source,
  }
}
