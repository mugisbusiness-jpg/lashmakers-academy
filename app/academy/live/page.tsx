import Link from "next/link";
import { Radio, CalendarDays, LockKeyhole } from "lucide-react";
import { getLiveSessions, planAllows } from "@/lib/data";
import { requireMember } from "@/lib/session";

export default async function LivePage() {
  const member = await requireMember();
  const sessions = await getLiveSessions();
  return (
    <>
      <div className="eyebrow">Live classroom</div>
      <h1 style={{marginTop:10}}>Learn together, live.</h1>
      <p className="muted" style={{maxWidth:650}}>Join private interactive sessions directly in the Academy — no Zoom account or meeting ID.</p>
      <div className="list" style={{marginTop:32}}>
        {sessions.map((s) => {
          const allowed = planAllows(member.plan, s.required_plan);
          return (
            <div className="card row" key={s.id}>
              <div style={{display:"flex",gap:16,alignItems:"center"}}>
                <div className="gateMark" style={{margin:0,width:44,height:44,borderRadius:14}}><Radio size={19}/></div>
                <div>
                  <strong>{s.title}</strong>
                  <div className="muted" style={{fontSize:12,marginTop:5}}>
                    <CalendarDays size={12} style={{verticalAlign:"middle",marginRight:5}}/>
                    {new Date(s.starts_at).toLocaleString()} · {s.duration_minutes} min · {s.mode}
                  </div>
                </div>
              </div>
              {allowed ? <Link className="btn small" href={`/academy/live/${s.id}`}>Open room</Link> :
                <Link className="btn secondary small" href="/academy/membership"><LockKeyhole size={14}/> Upgrade</Link>}
            </div>
          )
        })}
      </div>
    </>
  );
}
