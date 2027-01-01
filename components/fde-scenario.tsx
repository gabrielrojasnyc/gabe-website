"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { stages } from "@/lib/fde-case"
import type { SceneHandle } from "./fde-scene"

function StaticScene({step,approved}:{step:number;approved:boolean}){
  const allocated=step>=2
  return <svg viewBox="0 0 660 320" className="fde-static" aria-hidden="true">
    <defs><pattern id="fde-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" fill="none" stroke="#ddd" strokeWidth=".6"/></pattern></defs>
    <rect width="660" height="320" fill="#f5f3f0"/><rect width="660" height="320" fill="url(#fde-grid)"/>
    <path d="M76 210 330 80 584 210 330 305Z" fill="#e1dfda" stroke="#8c8882"/>
    <path d="M190 218L328 145 470 218" stroke="#a32947" strokeWidth="5" strokeDasharray="8 7" fill="none"/>
    <g fill="#f8f6f1" stroke="#2a2825" strokeWidth="1.4"><path d="M252 127 330 86 408 127 330 169Z"/><path d="M252 127 330 169 330 220 252 180Z" fill="#9e9a92"/><path d="M330 169 408 127 408 180 330 220Z" fill="#c9c5bd"/></g>
    {Array.from({length:8},(_,n)=>{const x=272+(n%4)*30+(n>=4?16:0)-(allocated?145:0),y=117+Math.floor(n/4)*16+(allocated?64:0);return <g key={n} stroke="#554a3e" strokeWidth=".7"><path d={"M"+x+" "+y+"l13 -7 13 7 -13 7z"} fill="#d6be9a"/><path d={"M"+x+" "+y+"l13 7v17l-13 -7z"} fill="#9f825d"/><path d={"M"+(x+13)+" "+(y+7)+"l13 -7v17l-13 7z"} fill="#ba9d76"/></g>})}
    <g transform="translate(88 202)"><rect width="104" height="45" rx="2" fill="#eae7e0" stroke="#242424"/><rect x="104" y="10" width="28" height="35" fill="#444"/><circle cx="22" cy="48" r="10" fill="#242424"/><circle cx="106" cy="48" r="10" fill="#242424"/><text x="54" y="27" textAnchor="middle" fontSize="12" fill="#111" fontWeight="700">ORDER A</text></g>
    <g transform="translate(438 202)"><rect x="28" width="104" height="45" rx="2" fill="#eae7e0" stroke="#242424"/><rect y="10" width="28" height="35" fill="#444"/><circle cx="25" cy="48" r="10" fill="#242424"/><circle cx="110" cy="48" r="10" fill="#242424"/><text x="80" y="27" textAnchor="middle" fontSize="12" fill="#111" fontWeight="700">ORDER B</text></g>
    <g fontFamily="monospace" fontWeight="600" fontSize="11" fill="#353332"><text x="330" y="52" textAnchor="middle">{allocated?"SHARED INVENTORY · 0 AVAILABLE":"SHARED INVENTORY · 8 UNITS"}</text><text x="330" y="286" textAnchor="middle">{step===4?(approved?"PURCHASE REQUEST APPROVED · NO STOCK CHANGE":"PROPOSED PURCHASE REQUEST · HUMAN REVIEW"):allocated?"ORDER A: 8 ALLOCATED · ORDER B: 0":step===1?"DELETE HANDOFFS · KEEP THE INVENTORY RULE":"TWO ORDERS · ONE AVAILABLE STOCK"}</text></g>
  </svg>
}

const motionQuery = "(prefers-reduced-motion: reduce)"
function subscribeMotionPreference(notify: () => void) {
  const media = window.matchMedia(motionQuery)
  media.addEventListener("change", notify)
  return () => media.removeEventListener("change", notify)
}
function reduceMotion() { return window.matchMedia(motionQuery).matches }
// The server and no-JavaScript visitors receive the complete, stable still view.
function serverReduceMotion() { return true }

export default function FdeScenario() {
  const [step,setStep] = useState(0)
  const [approved,setApproved] = useState(false)
  const reduced = useSyncExternalStore(subscribeMotionPreference, reduceMotion, serverReduceMotion)
  const [viewMode,setViewMode] = useState<"auto"|"3d"|"still">("auto")
  const requested = viewMode === "3d" || (viewMode === "auto" && !reduced)
  const [previousRequested,setPreviousRequested] = useState(requested)
  const [sceneStatus,setSceneStatus] = useState<"loading"|"ready"|"unavailable">("loading")
  // Reset the result when the desired view changes, before committing a stale canvas.
  if (requested !== previousRequested) {
    setPreviousRequested(requested)
    setSceneStatus("loading")
  }
  const sceneState = requested ? sceneStatus : "idle"
  const host = useRef<HTMLDivElement>(null)
  const scene = useRef<SceneHandle|null>(null)
  const actual = useRef({step,approved})

  useEffect(()=>{
    if(!requested || !host.current) return
    let cancelled=false
    const mount=host.current
    import("./fde-scene").then(({mountScene})=>{
      if(cancelled) return
      scene.current=mountScene(mount,actual.current.step,actual.current.approved)
      setSceneStatus("ready")
    }).catch(()=>{
      if(!cancelled) setSceneStatus("unavailable")
    })
    return ()=>{ cancelled=true;scene.current?.dispose();scene.current=null }
  },[requested])

  useEffect(()=>{actual.current={step,approved};scene.current?.update(step,approved)},[step,approved])

  const current=stages[step]
  const allocated=step>=2
  const proposal=step===4
  const next=()=>setStep(n=>Math.min(stages.length-1,n+1))
  return <section className="fde-interactive" aria-labelledby="scenario-heading">
    <header className="fde-stage-head"><div><p className="eyebrow">▍ CASE STUDY / SYNTHETIC REPLAY</p><h2 id="scenario-heading">The eight-unit decision.</h2><p>One case. Five steps. Inspect the decision, then approve the simulated purchase request.</p></div><span className="status-tag">No live inference</span></header>
    <noscript><p className="fde-limit">JavaScript is disabled. The complete scenario and every recorded result are available in the steps below.</p></noscript><div className="fde-stepper" aria-label="Scenario steps">{stages.map((s,i)=><button key={s.short} type="button" aria-current={step===i?"step":undefined} className={step===i?"fde-selected":undefined} onClick={()=>setStep(i)}><span>0{i+1}</span>{s.short}</button>)}</div>
    <div className="fde-case-grid">
      <figure className="fde-figure">
        <div className="fde-stage">
          <div ref={host} className={sceneState==="ready"?"fde-webgl":"fde-webgl fde-webgl-hidden"} aria-hidden="true"/>
          {sceneState!=="ready"&&<StaticScene step={step} approved={approved}/>}
          <div className="fde-stage-label"><span>WAREHOUSE / ILLUSTRATIVE SCENE</span><span>{String(step+1).padStart(2,"0")} / 05</span></div>
        </div>
        <figcaption className="fde-caption"><p>{proposal&&approved?"The purchase request is approved in the simulation. Order B still has no allocation.":current.visual}</p><span role="status" className="fde-view-status">{sceneState==="ready"?"Interactive 3D ready.":sceneState==="loading"?"Loading interactive 3D…":sceneState==="unavailable"?"3D unavailable. Still view active.":"Still view active."}</span><button type="button" className="fde-text-button" onClick={()=>setViewMode(requested?"still":"3d")}>{requested?"Use still view":"Load interactive 3D"}</button></figcaption>
      </figure>
      <div className="fde-stage-copy" aria-live="polite" aria-atomic="true">
        <p className="eyebrow">STEP {String(step+1).padStart(2,"0")} / {current.short}</p>
        <h3>{current.headline}</h3><p>{current.copy}</p>
        <div className="fde-owner"><p className="eyebrow">ACCOUNTABLE OWNER</p><strong>{current.owner}</strong></div>
        <dl className="fde-ledger">
          <div><dt>Available</dt><dd>{allocated?0:8}</dd></div>
          <div><dt>A allocated</dt><dd>{allocated?8:0}</dd></div>
          <div><dt>B allocated</dt><dd>0</dd></div>
        </dl>
        <p className="fde-ledger-copy">{current.ledger}</p>
        {proposal&&<div className="fde-approval"><p className="eyebrow">RECORDED AGENT PROPOSAL</p><p>Request a purchase to recover order B. This proposal does not award stock.</p>{approved?<p className="fde-approved"><strong>Approved in this simulation.</strong> Readback: eight awarded once, zero available, B unallocated. No live order or purchase was sent.</p>:<button type="button" className="primary-link" onClick={()=>setApproved(true)}>Approve simulated request <span aria-hidden="true">→</span></button>}</div>}
        <div className="fde-controls"><button type="button" disabled={step===0} onClick={()=>setStep(n=>n-1)}>Previous</button><button type="button" disabled={step===4} onClick={next}>Next <span aria-hidden="true">→</span></button><button type="button" onClick={()=>{setStep(0);setApproved(false)}}>Reset</button></div>
      </div>
    </div>
  </section>
}
