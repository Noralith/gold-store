import ActionLink from '../ui/ActionLink.jsx'
import Chevron from '../ui/Chevron.jsx'

export default function FaqAccordion({ questions, openId, onToggle, categoryTitle }) {
  return (
    <section className="faq-accordion" aria-label={categoryTitle}>
      {questions.map(({ id, question, answer, link }) => {
        const expanded = openId === id
        const buttonId = `faq-question-${id}`
        const panelId = `faq-answer-${id}`

        return (
          <article key={id} className="faq-item">
            <h2>
              <button
                type="button"
                id={buttonId}
                className="faq-question"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => onToggle(id)}
              >
                <span>{question}</span>
                <span className="faq-chevron">
                  <Chevron direction={expanded ? 'up' : 'down'} />
                </span>
              </button>
            </h2>
            <div
              id={panelId}
              aria-labelledby={buttonId}
              role="region"
              className="faq-answer"
              hidden={!expanded}
            >
              <p>{answer}</p>
              {link && <ActionLink to={link.to} className="faq-answer-link">{link.label}</ActionLink>}
            </div>
          </article>
        )
      })}
    </section>
  )
}
