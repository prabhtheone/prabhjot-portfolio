import {useEffect,useRef,useState} from 'react'
import {PROJECTS,OMNIROUTE_PRS,OMNIROUTE_PR_BASE} from '../data/projects'
const pr=(p:{number:number;title:string})=>{const u=OMNIROUTE_PR_BASE+p.number
return <div className="pr" key={p.number}><div className="pn"><a className="n" href={u} target="_blank" rel="noopener noreferrer">PR #{p.number} ↗</a><span className="mg">Merged</span></div><a className="t" href={u} target="_blank" rel="noopener noreferrer">{p.title}</a></div>}
function OmniPrs(){
const [open,setOpen]=useState(false);const wrap=useRef<HTMLDivElement>(null);const extra=OMNIROUTE_PRS.slice(2)
useEffect(()=>{if(wrap.current)(wrap.current as HTMLElement&{inert:boolean}).inert=!open},[open])
const toggle=()=>{setOpen(o=>!o);window.setTimeout(()=>window.dispatchEvent(new Event('ink:remeasure')),600)}
return <><div className="prs">{OMNIROUTE_PRS.slice(0,2).map(pr)}</div>
<div className={'morewrap'+(open?' open':'')} id="omni-more" ref={wrap} aria-hidden={!open}><div className="more"><div className="prs">{extra.map(pr)}</div></div></div>
<button type="button" className="moreb" aria-expanded={open} aria-controls="omni-more" onClick={toggle}>{open?'Show fewer contributions ↑':`View ${extra.length} more contributions ↓`}</button></>}
export default function Work(){return <section id="work"><p className="label">Selected work</p><h2 data-w>Proof that curiosity doesn’t stay on paper.</h2>
<div className="grid">{PROJECTS.map(p=>{const omni=p.repo==='OmniRoute',u=`https://github.com/${p.owner}/${p.repo}`
return <article key={p.repo} className={'card'+(omni?' wide':'')}>
<svg className="tick" viewBox="0 0 40 34" aria-hidden="true"><path className="ink" pathLength={1} data-pen d="M4 18l10 11L36 4"/></svg>
<h3><a data-w href={u} target="_blank" rel="noopener noreferrer" style={{textDecoration:'none'}}>{p.name}</a></h3>
<p>{p.description}</p>{omni&&<OmniPrs/>}
<div className="tags">{p.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div>
<a className="gh" href={u} target="_blank" rel="noopener noreferrer">View on GitHub ↗</a></article>})}</div></section>}
