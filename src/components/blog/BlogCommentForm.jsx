import { useState } from 'react'
import ActionButton from '../ui/ActionButton.jsx'
import LoadMoreList from '../ui/LoadMoreList.jsx'
import UserAvatar from '../ui/UserAvatar.jsx'
import SectionHeading from '../home/SectionHeading.jsx'
import BlogIcon from './BlogIcon.jsx'
import { blankBlogComment, validateBlogComment, submitDemoBlogComment } from '../../services/demoBlogComments.js'

const fields = [
  { id: 'name', label: 'نام شما', type: 'text', maxLength: 80, autoComplete: 'name' },
  { id: 'email', label: 'ایمیل', type: 'email', maxLength: 150, dir: 'ltr', autoComplete: 'email' },
  { id: 'message', label: 'دیدگاه شما', maxLength: 2000, multiline: true },
]

export default function BlogCommentForm({ slug, comments }) {
  const [draft, setDraft] = useState(blankBlogComment)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState(null)

  function update(id, value) {
    const next = { ...draft, [id]: value }
    setDraft(next)
    if (errors[id]) {
      const current = validateBlogComment(next).errors[id]
      setErrors(previous => {
        const updated = { ...previous }
        if (current) updated[id] = current
        else delete updated[id]
        return updated
      })
    }
    setFeedback(null)
  }

  async function submit(event) {
    event.preventDefault()
    if (loading) return
    const form = event.currentTarget
    const result = validateBlogComment(draft)
    setErrors(result.errors)
    setFeedback(null)
    if (!result.valid) {
      form.elements.namedItem(Object.keys(result.errors)[0])?.focus()
      return
    }
    setLoading(true)
    try {
      const saved = await submitDemoBlogComment(slug, result.values)
      if (saved.ok) {
        setDraft(blankBlogComment)
        setErrors({})
        setFeedback({ ok: true, text: 'دیدگاه آزمایشی شما با موفقیت ثبت شد.' })
      } else {
        setErrors(saved.errors)
        setFeedback({ ok: false, text: saved.issue ?? 'فیلدهای مشخص‌شده را بررسی کنید.' })
      }
    } catch {
      setFeedback({ ok: false, text: 'ثبت دیدگاه آزمایشی ناموفق بود. دوباره تلاش کنید.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="blog-comments" aria-label="دیدگاه‌ها">
      <SectionHeading title="دیدگاه شما" href={null} />
      <p className="blog-comment-intro">ایمیل شما منتشر نمی‌شود. بخش‌های * ضروری هستند.</p>
      <form className="blog-comment-form" onSubmit={submit} noValidate>
        <fieldset disabled={loading} className="blog-comment-fields">
          {fields.map(field => {
            const props = {
              id: `blog-comment-${field.id}`, name: field.id,
              value: draft[field.id], maxLength: field.maxLength, required: true,
              onChange: event => update(field.id, event.target.value),
              'aria-invalid': Boolean(errors[field.id]),
              'aria-describedby': errors[field.id] ? `blog-comment-${field.id}-error` : undefined,
            }
            return (
              <div className={`blog-comment-field ${field.multiline ? 'blog-comment-message' : ''}`.trim()} key={field.id}>
                <label htmlFor={props.id}>{field.label}: <span aria-hidden="true">*</span></label>
                {field.multiline
                  ? <textarea {...props} rows={7} />
                  : <input {...props} type={field.type} dir={field.dir} autoComplete={field.autoComplete} />}
                {errors[field.id] && <p className="blog-form-error" id={`${props.id}-error`} role="alert">{errors[field.id]}</p>}
              </div>
            )
          })}
          <div className="blog-comment-submit">
            <ActionButton type="submit" className={`blog-action ${loading ? 'blog-loading' : ''}`.trim()} disabled={loading} aria-busy={loading}>
              {loading ? <><span className="blog-spinner" aria-hidden="true"/>در حال ارسال...</> : 'ارسال دیدگاه'}
            </ActionButton>
          </div>
        </fieldset>
        <p className="blog-demo-note">نسخه نمایشی؛ از اطلاعات آزمایشی استفاده کنید. دیدگاه فقط در مرورگر ذخیره می‌شود و ایمیل ذخیره یا ارسال نمی‌شود.</p>
        <div aria-live="polite">
          {loading && <p className="blog-feedback">در حال ثبت آزمایشی دیدگاه...</p>}
          {feedback && <p className={feedback.ok ? 'blog-feedback blog-success' : 'blog-feedback blog-form-error'}>{feedback.ok && <BlogIcon name="check"/>}{feedback.text}</p>}
        </div>
      </form>
      <LoadMoreList key={slug} items={comments} listClassName="blog-comment-list"
        emptyContent={<p className="blog-demo-note">هنوز دیدگاهی ثبت نشده است.</p>}
        renderItem={comment => (
          <article className="blog-comment" key={comment.id}>
            <div className="blog-comment-heading">
              <div className="flex min-w-0 items-center gap-2">
                <UserAvatar authorId={comment.authorId} name={comment.name} className="size-9" />
                <strong className="min-w-0 break-words">{comment.name}</strong>
              </div>
              <time>{comment.date}</time>
            </div>
            <p>{comment.text}</p>
            {comment.reply && <div className="blog-comment-reply"><strong>پشتیبانی (نمونه):</strong> {comment.reply}</div>}
          </article>
        )}
      />
    </section>
  )
}
