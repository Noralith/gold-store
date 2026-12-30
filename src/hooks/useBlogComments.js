import useStoreSnapshot from './useStoreSnapshot.js'
import { blogCommentStore } from '../services/demoBlogComments.js'

export default function useBlogComments() {
  return useStoreSnapshot(blogCommentStore)
}
