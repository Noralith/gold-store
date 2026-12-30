import { useSyncExternalStore } from 'react'

export default function useStoreSnapshot(store) {
  return useSyncExternalStore(store.subscribe, store.snapshot, store.emptySnapshot)
}
