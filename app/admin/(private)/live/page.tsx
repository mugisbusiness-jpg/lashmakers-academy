import { getLiveSessions } from "@/lib/data";
import { AdminLiveForm } from "@/components/AdminLiveForm";
import Link from "next/link";
export default async function Page(){
 const sessions=await getLiveSessions();
 return <>
  <div className="eyebrow">Live classroom</div><h1 style={{marginTop:10}}>Schedule & host.</h1>
  <div className="twoCol">
   <div className="card"><h2>New session</h2><AdminLiveForm/></div>
   <div className="card"><h2>Sessions</h2>{sessions.map(s=><div className="row" key={s.id}><div><strong>{s.title}</strong><div className="muted" style={{fontSize:12,marginTop:5}}>{new Date(s.starts_at).toLocaleString()}</div></div><div style={{display:"flex",gap:8,alignItems:"center"}}><span className="badge">{s.mode}</span><Link className="btn small" href={`/admin/live/${s.id}`}>Host</Link></div></div>)}</div>
  </div>
 </>
}
