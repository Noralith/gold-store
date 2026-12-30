import { useSyncExternalStore } from 'react'
import { blogCommentStore } from '../services/demoBlogComments.js'

export default function useBlogComments() {
  return useSyncExternalStore(blogCommentStore.subscribe, blogCommentStore.snapshot, blogCommentStore.emptySnapshot)
}
