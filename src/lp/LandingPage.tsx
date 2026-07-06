import { lpContent, imagePaths } from '../lib/content'
import { TEL_LINK, track, trackCall, waLink } from '../lib/links'

const heroImg = imagePaths('lp-hero')

export default function LandingPage() {
  const variant: 'a' | 'b' = new URLSearchParams(window.location.search).get('v') === 'b' ? 'b' : 'a'
  const copy = lpContent[variant]
  const waHref = waLink(lpContent.whatsappMessage)

  function trackWa() {
    track('whatsapp_click', { source: `lp_${variant}` })
  }

  function trackTel() {
    trackCall(`lp_${variant}`)
  }

  return (
    <main className="lp">
      <section className="lp-hero">
        <picture>
          <source media="(min-width: 768px)" srcSet={heroImg.desktop} />
          <img
            src={heroImg.mobile}
            alt={lpContent.heroImageAlt}
            className="lp-hero-media"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
          />
        </picture>
        <div className="lp-hero-copy">
          <p className="lp-eyebrow">{copy.eyebrow}</p>
          <h1>{copy.h1}</h1>
          <p className="lp-sub">{copy.sub}</p>
          <div className="lp-cta-row">
            <a href={waHref} target="_blank" rel="noopener" className="lp-btn lp-btn-whatsapp" onClick={trackWa}>
              {lpContent.ctas.whatsapp}
            </a>
            <a href={TEL_LINK} className="lp-btn lp-btn-call" onClick={trackTel}>
              {lpContent.ctas.call}
            </a>
          </div>
        </div>
      </section>

      <section className="lp-trust-strip">
        {lpContent.trustStrip.map((item) => (
          <span key={item} className="lp-trust-chip">
            {item}
          </span>
        ))}
      </section>

      <section className="lp-price">
        <p className="lp-price-amount">{lpContent.price.amount}</p>
        <p className="lp-price-qualifier">{lpContent.price.qualifier}</p>
        <p className="lp-price-line">{lpContent.price.line}</p>
      </section>

      <section className="lp-amenities">
        <h2>{lpContent.amenitiesHeading}</h2>
        <ul className="lp-amenities-list">
          {lpContent.amenities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="lp-cta-row lp-cta-row-repeat">
        <a href={waHref} target="_blank" rel="noopener" className="lp-btn lp-btn-whatsapp" onClick={trackWa}>
          {lpContent.ctas.whatsapp}
        </a>
        <a href={TEL_LINK} className="lp-btn lp-btn-call" onClick={trackTel}>
          {lpContent.ctas.call}
        </a>
      </section>

      <section className="lp-faq">
        <h2>{lpContent.faqHeading}</h2>
        {lpContent.faq.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </section>

      <section className="lp-final">
        <p className="lp-final-line">{lpContent.finalLine}</p>
        <a href={waHref} target="_blank" rel="noopener" className="lp-btn lp-btn-whatsapp lp-btn-lg" onClick={trackWa}>
          {lpContent.ctas.whatsapp}
        </a>
        <a href={TEL_LINK} className="lp-tel-link" onClick={trackTel}>
          {lpContent.ctas.call}
        </a>
      </section>
    </main>
  )
}
