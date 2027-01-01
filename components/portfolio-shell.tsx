import Link from "next/link"
import { site } from "@/lib/portfolio-content"

export function SiteHeader() {
  return (
    <header className="site-header page-width">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Link className="wordmark" href="/" aria-label="Gabriel Rojas home"><span aria-hidden="true" className="mark">▍</span> Gabriel Rojas</Link>
      <nav aria-label="Main navigation">
        <Link href="/#leadership">Leadership</Link>
        <Link href="/#work">Selected work</Link>
        <Link href="/#approach">Approach</Link>
        <Link href="/#writing">Writing</Link>
        <a className="nav-cta" href={site.linkedin}>Connect <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer page-width">
      <div><p className="eyebrow"><span aria-hidden="true" className="mark">▍</span> GABRIEL ROJAS</p><p>Enterprise AI, product &amp; engineering.</p></div>
      <nav aria-label="External profiles"><a href={site.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a><a href={site.github}>GitHub <span aria-hidden="true">↗</span></a><a href={site.publication}>Production Notes <span aria-hidden="true">↗</span></a></nav>
    </footer>
  )
}
