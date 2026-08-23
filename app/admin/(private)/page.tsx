import { getCourses, getLiveSessions, listCodes } from "@/lib/data";
import { integrationStatus } from "@/lib/integrations";

export default async function AdminHome(){
 const [courses,live,codes,status]=await Promise.all([getCourses(),getLiveSessions(),listCodes(),integrationStatus()]);
 return <>
  <div className="eyebrow">Control center</div><h1 style={{marginTop:10}}>Academy overview.</h1>
  <div className="adminGrid">
   <div className="card kpi"><span className="muted">Courses</span><strong>{courses.length}</strong></div>
   <div className="card kpi"><span className="muted">Live sessions</span><strong>{live.length}</strong></div>
   <div className="card kpi"><span className="muted">Access codes</span><strong>{codes.length}</strong></div>
   <div className="card kpi"><span className="muted">Infrastructure</span><strong style={{fontSize:22}}>{status.livekit?"Live ready":"Setup needed"}</strong></div>
  </div>
  <div className="twoCol" style={{marginTop:18}}>
    <div className="card"><div className="eyebrow">LiveKit</div><h2 style={{marginTop:10}}>{status.livekit?"Connected":"Not configured"}</h2><p className="muted">Self-hosted real-time video classroom.</p></div>
    <div className="card"><div className="eyebrow">Stripe</div><h2 style={{marginTop:10}}>{status.stripe?"Connected":"Not configured"}</h2><p className="muted">Recurring membership billing.</p></div>
  </div>
 </>
}
