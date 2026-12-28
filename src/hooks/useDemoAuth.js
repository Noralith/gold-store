import { useSyncExternalStore } from 'react'
import { getDemoSession, subscribeDemoSession, demoSessionServerSnapshot } from '../services/demoAuth.js'

export default function useDemoAuth() {
  return useSyncExternalStore(subscribeDemoSession,getDemoSession,demoSessionServerSnapshot)
}
