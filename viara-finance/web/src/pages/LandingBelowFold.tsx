import { formatAmount } from '../lib/money'
import { landingContent } from './landingContent'

export function LandingBelowFold() {
  const { problems, features, howItWorks, assistant, privacy, faqs, finalCta, footer } =
    landingContent
  const assistantAnswer = assistant.answerTemplate
    .replace('{spend}', formatAmount(assistant.sampleNumbersMinor.spend))
    .replace('{over}', formatAmount(assistant.sampleNumbersMinor.over))
    .replace('{budget}', formatAmount(assistant.sampleNumbersMinor.budget))

  return (
    <>
      <section className="landing-section problem-section">
        <div className="landing-container">
          <p className="landing-eyebrow">{problems.eyebrow}</p>
          <h2>{problems.heading}</h2>
          <div className="problem-grid">
            {problems.items.map((item, index) => (
              <article className="problem-item" key={item.title}>
                <span className="problem-index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-section feature-section" id="features">
        <div className="landing-container">
          <p className="landing-eyebrow">{features.eyebrow}</p>
          <h2>{features.heading}</h2>
          <div className="feature-grid">
            {features.items.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <div className="feature-card-top">
                  <span className="feature-number">{feature.number}</span>
                  <span className={feature.availability === 'MVP' ? 'availability' : 'availability coming-soon'}>
                    {feature.availability}
                  </span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-section how-section" id="how-it-works">
        <div className="landing-container">
          <p className="landing-eyebrow">{howItWorks.eyebrow}</p>
          <h2>{howItWorks.heading}</h2>
          <ol className="steps-grid">
            {howItWorks.steps.map((step) => (
              <li className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="landing-section assistant-section" id="viara-assistant">
        <div className="landing-container assistant-grid">
          <div className="assistant-copy">
            <p className="landing-eyebrow">{assistant.eyebrow}</p>
            <h2>{assistant.heading}</h2>
            <p>{assistant.support}</p>
            <p className="assistant-disclaimer">{assistant.disclaimer}</p>
          </div>
          <div className="chat-preview" aria-label={assistant.exampleLabel}>
            <div className="chat-header">
              <span className="chat-avatar" aria-hidden="true">V</span>
              <div><strong>Viara</strong><span>Example conversation</span></div>
            </div>
            <p className="chat-question">{assistant.question}</p>
            <div className="chat-answer">
              <span>{assistant.answerSource}</span>
              <p>{assistantAnswer}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="landing-section privacy-section" id="privacy">
        <div className="landing-container">
          <p className="landing-eyebrow">{privacy.eyebrow}</p>
          <h2>{privacy.heading}</h2>
          <div className="privacy-grid">
            {privacy.items.map((item) => (
              <article className="privacy-item" key={item.title}>
                <span className="privacy-check" aria-hidden="true">✓</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-section faq-section" id="faq">
        <div className="landing-container faq-container">
          <div>
            <p className="landing-eyebrow">{faqs.eyebrow}</p>
            <h2>{faqs.heading}</h2>
          </div>
          <div className="faq-list">
            {faqs.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}<span aria-hidden="true">+</span></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="landing-container final-cta-inner">
          <div><h2>{finalCta.heading}</h2><p>{finalCta.support}</p></div>
          <a className="ui-button ui-button-light" href="/register">{finalCta.action}<span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="landing-container footer-inner">
          <a className="footer-brand" href="/" aria-label="Viara Finance home">
            <img className="brand-mark" src="/brand/viara-monogram.svg" alt="" aria-hidden="true" />
            <span>Viara Finance</span>
          </a>
          <p>{footer.note}</p>
          <nav aria-label="Footer">
            <a href="/privacy">{footer.privacy}</a>
            <a href="/terms">{footer.terms}</a>
            <a href="#contact-placeholder" id="contact-placeholder">{footer.contact}</a>
          </nav>
        </div>
      </footer>
    </>
  )
}
