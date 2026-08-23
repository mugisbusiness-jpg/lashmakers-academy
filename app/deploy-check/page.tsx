import Link from "next/link";
import type { ReactNode } from "react";
import { CheckCircle2, CircleAlert, ExternalLink, Server, ShieldCheck, Video, WalletCards } from "lucide-react";
import { demoMode } from "@/lib/db";
import { integrationStatus } from "@/lib/integrations";

export const dynamic = "force-dynamic";

function StatusCard({title, ok, text, icon}:{title:string;ok:boolean;text:string;icon:ReactNode}){
  return <div className="card deployStatus">
    <div style={{display:"flex",alignItems:"center",gap:12}}>
      <div className="gateMark" style={{width:42,height:42,borderRadius:13,margin:0}}>{icon}</div>
      <div><strong>{title}</strong><div className="muted" style={{fontSize:12,marginTop:4}}>{text}</div></div>
    </div>
    <span className={`statusDot ${ok?"ok":""}`} />
  </div>
}

export default async function DeployCheck(){
  const integrations=await integrationStatus();
  const dbConfigured=!!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
  const url=process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "Local development";
  return <main className="gateWrap" style={{placeItems:"start center"}}>
    <section style={{width:"min(100%,980px)",padding:"34px 0 80px"}}>
      <div className="eyebrow">Deployment status</div>
      <h1 style={{marginTop:12}}>Vercel test console.</h1>
      <p className="muted" style={{maxWidth:720}}>Use this page before connecting the custom domain. Demo mode deliberately simulates memberships and live video so the interface can be tested first. Supabase, Stripe and LiveKit can then be connected one by one.</p>
      <div className="card" style={{marginTop:24}}>
        <div className="row"><span>Current URL</span><strong>{url}</strong></div>
        <div className="row"><span>Application mode</span><span className="badge">{demoMode?"Demo / staging":"Production"}</span></div>
        <div className="row"><span>Indexing</span><span className="badge">{process.env.ALLOW_INDEXING==="true"?"Allowed":"Blocked"}</span></div>
      </div>
      <div className="deployGrid">
        <StatusCard title="Academy app" ok text="Next.js frontend + backend routes are available." icon={<CheckCircle2 size={20}/>}/>
        <StatusCard title="Supabase" ok={demoMode || dbConfigured} text={demoMode?"Demo data active. Add Supabase for persistent testing.":dbConfigured?"Persistent database configured.":"Database credentials are missing."} icon={<Server size={20}/>}/>
        <StatusCard title="Subscriptions" ok={demoMode || integrations.stripe} text={demoMode?"Stripe checkout is simulated in demo mode.":integrations.stripe?"Stripe secret configured.":"Stripe is not connected."} icon={<WalletCards size={20}/>}/>
        <StatusCard title="Live video" ok={demoMode || integrations.livekit} text={demoMode?"Browser live-room simulator active.":integrations.livekit?"LiveKit server connected.":"LiveKit server is not connected."} icon={<Video size={20}/>}/>
        <StatusCard title="Access security" ok text="Signed HTTP-only member/admin sessions are enabled." icon={<ShieldCheck size={20}/>}/>
        <StatusCard title="Production readiness" ok={!demoMode && dbConfigured && integrations.livekit && integrations.stripe} text={!demoMode && dbConfigured && integrations.livekit && integrations.stripe?"Core production services are connected.":"Keep testing before enabling the custom domain."} icon={<CircleAlert size={20}/>}/>
      </div>
      <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:22}}>
        <Link className="btn" href="/">Test student access <ExternalLink size={16}/></Link>
        <Link className="btn secondary" href="/admin/login">Open admin <ExternalLink size={16}/></Link>
        <a className="btn secondary" href="/api/health">Health JSON <ExternalLink size={16}/></a>
      </div>
      {demoMode && <div className="card" style={{marginTop:22}}>
        <strong>Vercel demo credentials</strong>
        <p className="muted" style={{margin:"10px 0 0"}}>Student code: <b style={{color:"white"}}>DEMO2026</b> · Admin password: <b style={{color:"white"}}>admin2026</b>. Change the admin password before sharing the deployment publicly.</p>
      </div>}
    </section>
  </main>
}
