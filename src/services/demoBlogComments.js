import createDemoStore from './createDemoStore.js'
import { getDemoSession } from './demoAuth.js'
import { DEMO_PROFILE_ID } from './profilePhoto.js'
import { getBlogPost } from '../data/blog.js'

export const blankBlogComment = { name: '', email: '', message: '' }
export const blogCommentStore = createDemoStore('gold-store.demo.blog-comments.v1', [])
const sampleComment = {
  id: 'blog-comment-example', slug: 'titanium-jewelry-guide', authorId: 'example-blog-reviewer',
  name: 'دیدگاه نمونه', text: 'مطالب برای انتخاب زیورآلات مفید بود.',
  date: 'نمونه آزمایشی', reply: 'از همراهی شما ممنونیم.',
}
export function getBlogComments(slug, snapshot) {
  const items = blogCommentStore.read(snapshot).filter(item => item && item.slug === slug
    && typeof item.name === 'string' && typeof item.text === 'string')
  return slug === sampleComment.slug ? [...items, sampleComment] : items
}
export function validateBlogComment(draft) {
  const values = Object.fromEntries(Object.keys(blankBlogComment).map(key => [key, String(draft[key] ?? '').trim()]))
  const errors = {}
  if (!values.name) errors.name = 'لطفاً نام خود را وارد کنید.'
  else if (values.name.length > 80) errors.name = 'نام نباید بیشتر از ۸۰ حرف باشد.'
  if (!values.email) errors.email = 'لطفاً ایمیل را وارد کنید.'
  else if (values.email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'ایمیل واردشده معتبر نیست.'
  if (!values.message) errors.message = 'لطفاً دیدگاه خود را بنویسید.'
  else if (values.message.length > 2000) errors.message = 'دیدگاه نباید بیشتر از ۲۰۰۰ حرف باشد.'
  return { values, errors, valid: Object.keys(errors).length === 0 }
}
export async function submitDemoBlogComment(slug, draft) {
  const check = validateBlogComment(draft)
  if (!getBlogPost(slug)) return { ok: false, errors: {}, issue: 'مقاله پیدا نشد.' }
  if (!check.valid) return { ok: false, errors: check.errors }
  // Capture the author at submission time, not the current visitor at render time.
  // Guest entries and older records without an authorId use the default avatar.
  const authorId = getDemoSession() ? DEMO_PROFILE_ID : null
  await new Promise(resolve => setTimeout(resolve, 900))
  // Deliberately exclude email from the local data; nothing is sent to a server.
  const item = {
    id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()),
    slug, authorId, name: check.values.name, text: check.values.message,
    date: new Intl.DateTimeFormat('fa-IR').format(new Date()),
  }
  blogCommentStore.write([item, ...blogCommentStore.read()])
  return { ok: true, item }
}
