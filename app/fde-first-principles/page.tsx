import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader, SiteFooter } from "@/components/portfolio-shell"
import FdeScenario from "@/components/fde-scenario"
import { evidence, stages, sources } from "@/lib/fde-case"
import { site } from "@/lib/portfolio-content"
import "../../components/fde-case.css"

export const metadata: Metadata = {
  title: "From customer problem to verified product | Gabriel Rojas",
  description: "A synthetic forward-deployed engineering case study on simplifying a scarce-inventory workflow before automation.",
  alternates: { canonical: `${site.url}/fde-first-principles` },
  openGraph: { title: "First simplify. Then automate.", description: "A synthetic forward-deployed engineering case study with recorded verification evidence and a 3D allocation replay.", url: `${site.url}/fde-first-principles`, type: "article", images: [{url: "/portfolio-og.png", width:1200, height:630, alt:"Gabriel Rojas executive portfolio"}] },
  twitter: { card: "summary_large_image", title: "First simplify. Then automate.", description: "A synthetic forward-deployed engineering case study with recorded verification evidence and a 3D allocation replay.", images: ["/portfolio-og.png"] },
}

export default function FdePage(){
  return <><SiteHeader/><main id="main-content" tabIndex={-1} className="page-width detail-page fde-page">
    <Link href="/#leadership" className="text-link back-link"><span aria-hidden="true">←</span> Executive experience</Link>
    <header className="fde-hero"><p className="eyebrow"><span className="mark" aria-hidden="true">▍</span> FORWARD-DEPLOYED ENGINEERING / SYNTHETIC CASE STUDY</p><h1>First simplify. Then automate.</h1>
      <p className="detail-lead">Start with the customer’s outcome. Strip the process to its minimum useful form. Make the remaining decisions reliable before adding agents.</p>
      <p className="fde-note">Research-inspired proposed FDE operating loop, illustrated with a synthetic Wayline allocation case from a local research lab. This is not an ADP customer project, a production-certified ERP, or a claim of employment or endorsement by the organizations cited below.</p>
    </header>
    <FdeScenario/>
    <section className="content-section fde-results" aria-labelledby="fde-results">
      <header className="section-heading"><p className="eyebrow">▍ WAYLINE / SCOPED MEASURED EVIDENCE</p><h2 id="fde-results">Measure the invariant.</h2><p>These are the scoped, recorded experiment results. The interactive case is a simplified replay, not the underlying test engine.</p></header>
      <dl className="fde-metrics">{evidence.map(e=><div key={e.label}><dt>{e.label}</dt><dd><strong>{e.value}</strong><span>{e.detail}</span></dd></div>)}</dl>
      <p className="fde-limit"><strong>Limits:</strong> Legacy OFBiz comparison matched inventory effects only, not full optimization. Agent proposals were recorded, not live inference. No live rollout or purchase ran in this simulation. These results do not establish production certification or unmeasured productivity, ROI or cost savings.</p>
    </section>
    <section className="content-section" aria-labelledby="fde-loop">
      <header className="section-heading"><p className="eyebrow">▍ FDE OPERATING LOOP / CUSTOMER OWNERSHIP</p><h2 id="fde-loop">A repeatable customer delivery practice.</h2><p>Use the same disciplined workflow from discovery to adoption. The owner of the business outcome stays accountable.</p></header>
      <ol className="fde-loop">{stages.map((s,i)=><li key={s.short}><span>0{i+1}</span><div><h3>{s.headline}</h3><p>{s.copy}</p><small>{s.owner}</small></div></li>)}</ol>
      <p className="fde-limit"><strong>Close the loop:</strong> customer handoff, operating readiness and adoption evidence inform Product, Engineering and Research. Reuse the validated playbook. Do not automate unnecessary work.</p>
    </section>
    <section className="content-section fde-sources" aria-labelledby="fde-sources">
      <header className="section-heading"><p className="eyebrow">▍ RESEARCH / OFFICIAL ROLE DESCRIPTIONS</p><h2 id="fde-sources">Where the practice comes from.</h2><p>Public role descriptions informed the proposed loop. They do not certify this example or imply a company relationship.</p></header>
      <div className="writing-grid fde-source-grid">{sources.map(s=><article key={s.href}><h3><a href={s.href}>{s.name} <span aria-hidden="true">↗</span></a></h3><p>{s.detail}</p></article>)}</div>
    </section>
  </main><SiteFooter/></>
}
