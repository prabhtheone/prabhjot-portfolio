import {useCallback,useEffect,useRef,useState} from 'react'
import {SUPABASE_CONFIGURED,fetchApproved,submitSignature,isPng} from '../lib/supabase'
const INK='#15151a'
function Pad(){
const cv=useRef<HTMLCanvasElement>(null)
const s=useRef({down:false,len:0,ink:false,lx:0,ly:0,mx:0,my:0,w:2,wid:0})
const [msg,setMsg]=useState('');const [busy,setBusy]=useState(false);const [stampKey,setStampKey]=useState(0);const [stampOn,setStampOn]=useState(false)
const [items,setItems]=useState<string[]>([]);const [loading,setLoading]=useState(SUPABASE_CONFIGURED);const [loadErr,setLoadErr]=useState(false)
const ctx=()=>cv.current!.getContext('2d')!
const size=useCallback(()=>{const c=cv.current;if(!c)return;const r=c.getBoundingClientRect();if(!r.width||Math.round(r.width)===s.current.wid)return
s.current.wid=Math.round(r.width);const d=window.devicePixelRatio||1,prev=s.current.ink?c.toDataURL():null
c.width=Math.round(r.width*d);c.height=Math.round(r.height*d);const x=ctx();x.setTransform(d,0,0,d,0,0);x.lineCap=x.lineJoin='round';x.strokeStyle=x.fillStyle=INK
if(prev){const i=new Image();i.onload=()=>x.drawImage(i,0,0,r.width,r.height);i.src=prev}},[])
useEffect(()=>{size();const ro=new ResizeObserver(size);ro.observe(cv.current!);return()=>ro.disconnect()},[size])
const loadGallery=useCallback(async()=>{
if(SUPABASE_CONFIGURED){setLoading(true);setLoadErr(false);try{setItems((await fetchApproved()).map(x=>x.signature_png))}catch{setLoadErr(true)}setLoading(false)}
else{try{setItems((JSON.parse(localStorage.getItem('traces')||'[]') as unknown[]).filter(isPng))}catch{setItems([])}}},[])
useEffect(()=>{void loadGallery()},[loadGallery])
const pt=(e:React.PointerEvent)=>{const r=cv.current!.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
const down=(e:React.PointerEvent)=>{if(!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0))return;e.preventDefault();try{cv.current!.setPointerCapture(e.pointerId)}catch{/* ignore */}const q=s.current,[x,y]=pt(e)
q.down=true;q.lx=q.mx=x;q.ly=q.my=y;q.w=1.6;const c=ctx();c.beginPath();c.arc(x,y,1.5,0,7);c.fill();q.ink=true;setMsg('')}
const move=(e:React.PointerEvent)=>{const q=s.current;if(!q.down)return;e.preventDefault();const[x,y]=pt(e),b=cv.current!.getBoundingClientRect();if(x<0||y<0||x>b.width||y>b.height){q.down=false;return}const v=Math.hypot(x-q.lx,y-q.ly)
const pr=e.pointerType==='pen'?1+e.pressure*3:3.6,tw=Math.min(4.2,Math.max(1.1,pr-v*.09));q.w+=(tw-q.w)*.3;q.len+=v
const nx=(q.lx+x)/2,ny=(q.ly+y)/2,c=ctx();c.lineWidth=q.w;c.beginPath();c.moveTo(q.mx,q.my);c.quadraticCurveTo(q.lx,q.ly,nx,ny);c.stroke();q.mx=nx;q.my=ny;q.lx=x;q.ly=y}
const up=(e:React.PointerEvent)=>{s.current.down=false;try{if(cv.current?.hasPointerCapture(e.pointerId))cv.current.releasePointerCapture(e.pointerId)}catch{/* ignore */}}
const clear=()=>{const c=cv.current!;const x=ctx();x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.restore();s.current.ink=false;s.current.len=0}
const retry=()=>{clear();setMsg('');cv.current?.focus()}
const submit=async()=>{if(busy)return
if(s.current.len<40){setMsg('Please sign with a few strokes first, then press “Leave my trace”.');cv.current?.focus();return}
const c=cv.current!,t=document.createElement('canvas');t.width=360;t.height=Math.round(360*c.height/c.width);t.getContext('2d')!.drawImage(c,0,0,t.width,t.height)
const png=t.toDataURL('image/png');if(png.length>90000){setMsg('That signature is too detailed. Please clear it and sign again more simply.');return}
const done=(m:string)=>{setStampKey(k=>k+1);setStampOn(true);window.setTimeout(()=>setStampOn(false),2600);clear();setMsg(m)}
if(!SUPABASE_CONFIGURED){let ok=true;try{const a=JSON.parse(localStorage.getItem('traces')||'[]') as string[];a.push(png);localStorage.setItem('traces',JSON.stringify(a.slice(-6)))}catch{ok=false}
done(ok?'Thank you! Your trace has been left.':'Thank you for signing.');void loadGallery();return}
try{if(Date.now()-(Number(localStorage.getItem('gbLast'))||0)<60000){setMsg('Please wait a minute before signing again.');return}}catch{/* ignore */}
setBusy(true);setMsg('Sending your trace…')
try{await submitSignature(png);try{localStorage.setItem('gbLast',String(Date.now()))}catch{/* ignore */}done('Thank you! Your trace was sent and will appear once it has been reviewed.')}
catch(e){setMsg(/rate/i.test((e as Error).message)?'You have signed a few times recently. Please try again later.':'Sorry, your trace could not be sent. Please try again in a moment.')}
setBusy(false)}
return <>
<div className="gb"><canvas id="gpad" ref={cv} tabIndex={0} role="img" aria-label="Signature pad. Draw your signature with a mouse, trackpad, stylus or finger." onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up}/>
<span className="gline" aria-hidden="true">✕ sign here</span>{stampOn&&<div className="stamp go" key={stampKey} aria-hidden="true">trace<br/>left</div>}</div>
<div className="gbtn"><button className="cta p" type="button" onClick={submit} disabled={busy}>Leave my trace</button><button className="cta" type="button" onClick={retry}>Clear and retry</button></div>
<p className="gmsg" role="status" aria-live="polite">{msg}</p>
{SUPABASE_CONFIGURED&&<p className="gnote">Signatures are reviewed before they appear here, so yours may take a little while to show up.</p>}
<div className="gall" aria-busy={loading}>{loading&&<span className="gnote">Loading signatures…</span>}{loadErr&&<span className="gnote">Could not load the guestbook right now.</span>}
{items.map((u,i)=><img key={i} src={u} alt={SUPABASE_CONFIGURED?'A signature left by a visitor':'A signature left in this browser'} loading="lazy"/>)}</div></>}
export default function Trace(){return <section id="trace" aria-labelledby="trace-h"><p className="label">LEAVE YOUR TRACE</p>
<p className="hand" style={{fontSize:34,color:'var(--tomato)',margin:'0 0 4px'}}>Before you go...</p>
<h2 id="trace-h" data-w>Leave a little ink behind.</h2>
<p className="hand" style={{fontSize:30,color:'var(--mute)',margin:'0 0 26px'}}>You came, you explored, you left a trace. Sign my little guestbook.</p>
<Pad/><p className="hand thanks">Thank you for stopping by.</p></section>}
