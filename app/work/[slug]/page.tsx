import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteHeader, SiteFooter } from "@/components/portfolio-shell"
import { site, work } from "@/lib/portfolio-content"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() { return work.map(({slug}) => ({slug})) }
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params
  const item = work.find((candidate) => candidate.slug === slug)
  if (!item) return {}
  const url = `${site.url}/work/${item.slug}`
  return { title: `${item.category.toLowerCase().replace(/\b\w/g, c => c.toUpperCase())} | Gabriel Rojas`, description: item.summary, alternates: { canonical: url }, openGraph: { title: item.title, description: item.summary, url, type: "article", images: [{url: "/portfolio-og.png", width:1200, height:630, alt:"Gabriel Rojas executive portfolio"}] }, twitter: { card: "summary_large_image", title: item.title, description: item.summary, images: ["/portfolio-og.png"] } }
}
export default async function WorkPage({params}: Props) {
  const {slug} = await params
  const item = work.find((candidate) => candidate.slug === slug)
  if (!item) notFound()
  return <><SiteHeader /><main id="main-content" tabIndex={-1} className="page-width detail-page"><Link href="/#work" className="text-link back-link"><span aria-hidden="true">←</span> All selected work</Link><article>
    <header className="detail-header"><p className="eyebrow"><span className="mark" aria-hidden="true">▍</span> {item.number} / {item.category}</p><h1>{item.title}</h1><p className="detail-lead">{item.summary}</p><span className="status-tag">{item.status}</span></header>
    <div className="detail-grid"><div className="detail-main"><section><h2>Problem</h2><p>{item.problem}</p></section><section><h2>Approach</h2><ol>{item.approach.map((step) => <li key={step}>{step}</li>)}</ol></section><section><h2>What it teaches</h2><p>{item.takeaway}</p></section></div><aside className="source-panel" aria-labelledby="sources-heading"><h2 id="sources-heading">Source evidence</h2><p>Original public artifacts. Read the full context and limitations at the source.</p>{item.evidence.map((source) => <a key={source.href} href={source.href}><small>{source.kind}</small>{source.title} <span aria-hidden="true">↗</span></a>)}</aside></div>
  </article><section className="detail-next"><p className="eyebrow">MORE SELECTED WORK</p>{work.filter((other) => other.slug !== item.slug).map((other) => <Link key={other.slug} href={`/work/${other.slug}`}>{other.category.toLowerCase().replace(/\b\w/g, c=>c.toUpperCase())} <span aria-hidden="true">→</span></Link>)}</section></main><SiteFooter /></>
}
