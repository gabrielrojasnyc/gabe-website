import Link from "next/link"
import { SiteHeader, SiteFooter } from "@/components/portfolio-shell"
import { site, work, writing } from "@/lib/portfolio-content"

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${site.url}/#profile`,
  url: `${site.url}/`,
  name: site.title,
  description: site.description,
  mainEntity: {
    "@type": "Person",
    "@id": `${site.url}/#gabriel-rojas`,
    name: site.name,
    url: `${site.url}/`,
    image: `${site.url}/portrait-960.webp`,
    description: "Enterprise AI, product and engineering leader who built and led a forward-deployed engineering program at ADP. Publisher of Production Notes.",
    sameAs: [site.linkedin, site.github, "https://gabrielrojasai.substack.com"],
    knowsAbout: ["Enterprise AI", "AI product development", "Forward-deployed engineering", "Model evaluation", "Reliability engineering", "Security engineering"],
  },
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="page-width">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }} />
        <section className="hero" aria-labelledby="profile-heading">
          <div className="hero-copy">
            <p className="eyebrow"><span className="mark" aria-hidden="true">▍</span> EXECUTIVE PROFILE / AUSTIN, TEXAS</p>
            <h1 id="profile-heading">Gabriel Rojas.</h1>
            <p className="hero-position">Enterprise AI, product &amp; engineering leadership.</p>
            <p className="hero-intro">I built and led a forward-deployed engineering (FDE) program at ADP. I lead product development and work closely with sales and client teams to identify the right solutions. I have advised CEOs and executives for more than 10 years.</p>
            <p className="hero-value">My focus: turn AI capability into useful, measurable and dependable product outcomes.</p>
            <div className="hero-actions"><Link className="primary-link" href="#work">Explore selected work <span aria-hidden="true">↓</span></Link><a className="text-link" href={site.linkedin}>Connect on LinkedIn <span aria-hidden="true">↗</span></a></div>
          </div>
          <figure className="portrait">
            <picture>
              <source media="(max-width: 660px)" srcSet="/portrait-640.webp" />
              <img src="/portrait-960.webp" srcSet="/portrait-640.webp 640w, /portrait-960.webp 960w" sizes="(max-width: 660px) 100vw, 360px" width="960" height="1200" alt="Portrait of Gabriel Rojas" fetchPriority="high" />
            </picture>
            <figcaption><span>GABRIEL ROJAS</span><span>PRODUCT · ENGINEERING · AI</span></figcaption>
          </figure>
        </section>
        <div className="signal-strip" aria-label="Professional focus areas"><span>01 / Forward-deployed engineering</span><span>02 / Product and customer delivery</span><span>03 / Reliable systems</span></div>
        <section id="leadership" className="content-section" aria-labelledby="leadership-heading">
          <header className="section-heading"><p className="eyebrow"><span className="mark" aria-hidden="true">▍</span> EXECUTIVE EXPERIENCE / ADP</p><h2 id="leadership-heading">Forward-deployed engineering at ADP.</h2><p>Forward-deployed engineering connects engineering teams to customer problems. My experience spans program leadership, product development and customer-facing sales engineering.</p></header>
          <div className="writing-grid">{[["PROGRAM LEADERSHIP", "Built and led the FDE program.", "I built the forward-deployed engineering program at ADP and managed FDE teams."], ["PRODUCT & CUSTOMER DELIVERY", "Led product, partnered with sales.", "I worked closely with sales and client teams to identify the right solutions."], ["EXECUTIVE ADVISORY", "More than 10 years.", "I have advised CEOs and executives for more than 10 years."]].map(([label,title,copy]) => <article key={label}><p className="eyebrow">{label}</p><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </section>
        <section className="content-section" aria-labelledby="fde-case-heading"><header className="section-heading"><p className="eyebrow"><span className="mark" aria-hidden="true">▍</span> SYNTHETIC FDE CASE STUDY</p><h2 id="fde-case-heading">First simplify. Then automate.</h2><p>Explore a synthetic eight-unit allocation problem through a research-inspired forward-deployed engineering loop, a 3D replay, and independent verification evidence.</p></header><Link className="primary-link" href="/fde-first-principles">Open the interactive case <span aria-hidden="true">→</span></Link></section>
        <section id="work" className="content-section" aria-labelledby="work-heading">
          <header className="section-heading"><p className="eyebrow"><span className="mark" aria-hidden="true">▍</span> 01 / SELECTED WORK</p><h2 id="work-heading">Evidence before claims.</h2><p>Public artifacts, field notes and experiments. Each links to its original source and distinguishes a demo from production evidence.</p></header>
          <div className="work-list">
            {work.map((item) => <article className="work-row" key={item.slug}>
              <div className="work-index" aria-hidden="true">{item.number}</div>
              <div className="work-copy"><p className="eyebrow work-category">{item.category}</p><h3><Link href={`/work/${item.slug}`}>{item.title}</Link></h3><p>{item.summary}</p><div className="work-evidence"><span className="status-tag">{item.status}</span><a href={item.evidence[0].href} aria-label={`Read original source: ${item.evidence[0].title}`}>Original source <span aria-hidden="true">↗</span></a></div></div>
              <Link className="work-arrow" href={`/work/${item.slug}`} aria-label={`Read case study: ${item.title}`}><span aria-hidden="true">→</span></Link>
            </article>)}
          </div>
        </section>
        <section id="approach" className="content-section approach" aria-labelledby="approach-heading">
          <header className="section-heading"><p className="eyebrow"><span className="mark" aria-hidden="true">▍</span> 02 / APPROACH</p><h2 id="approach-heading">From idea to dependable product.</h2><p>Four questions I bring to enterprise AI product and engineering decisions.</p></header>
          <div className="approach-grid">
            {[ ["01", "What problem matters?", "Start with the customer workflow, product outcome and cost of getting it wrong."], ["02", "What evidence is enough?", "Choose meaningful evaluation cases and make expected outcomes explicit."], ["03", "What can safely change?", "Keep business rules, permissions, security and human accountability in the delivery path."], ["04", "What happens when it fails?", "Design observability, recovery and independent checks before granting more autonomy."] ].map(([n,title,copy]) => <article key={n}><span className="approach-number">{n}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </section>
        <section id="writing" className="content-section" aria-labelledby="writing-heading">
          <header className="section-heading"><p className="eyebrow"><span className="mark" aria-hidden="true">▍</span> 03 / PRODUCTION NOTES</p><h2 id="writing-heading">Filed from production.</h2><p>I publish Production Notes to connect practical engineering decisions with enterprise AI strategy.</p></header>
          <div className="writing-grid">{writing.map((item) => <article key={item.href}><p className="eyebrow">{item.topic}</p><h3><a href={item.href}>{item.title} <span aria-hidden="true">↗</span></a></h3><p>{item.summary}</p></article>)}</div>
          <a className="text-link archive-link" href={site.publication}>Read the publication archive <span aria-hidden="true">↗</span></a>
        </section>
        <section className="contact-section" aria-labelledby="contact-heading"><div><p className="eyebrow"><span className="mark" aria-hidden="true">▍</span> CONTACT</p><h2 id="contact-heading">Let&apos;s build something that works.</h2><p>Connect for enterprise AI, product, engineering and customer delivery conversations.</p></div><a className="primary-link" href={site.linkedin}>Connect on LinkedIn <span aria-hidden="true">↗</span></a></section>
      </main>
      <SiteFooter />
    </>
  )
}
