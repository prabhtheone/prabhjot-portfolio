const URL_=(import.meta.env.VITE_SUPABASE_URL||'').replace(/\/$/,'')
const KEY=import.meta.env.VITE_SUPABASE_ANON_KEY||''
export const SUPABASE_CONFIGURED=Boolean(URL_&&KEY)
const PNG=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/
// The anon/publishable key is public by design; access is limited by Row Level Security (see supabase/schema.sql).
const headers:Record<string,string>={apikey:KEY,'Content-Type':'application/json',...(KEY.startsWith('sb_')?{}:{Authorization:`Bearer ${KEY}`})}
export async function fetchApproved():Promise<{id:string;signature_png:string}[]>{
const r=await fetch(`${URL_}/rest/v1/guestbook_signatures?select=id,signature_png&approved=eq.true&order=created_at.desc&limit=12`,{headers})
if(!r.ok)throw new Error('load failed')
return ((await r.json()) as {id:string;signature_png:string}[]).filter(x=>PNG.test(x.signature_png))}
export async function submitSignature(png:string):Promise<void>{
const r=await fetch(`${URL_}/rest/v1/rpc/submit_signature`,{method:'POST',headers,body:JSON.stringify({p_png:png})})
if(!r.ok){let m='';try{m=((await r.json()) as {message?:string}).message??''}catch{/* ignore */}throw new Error(m||'submit failed')}}
export const isPng=(s:unknown):s is string=>typeof s==='string'&&PNG.test(s)
