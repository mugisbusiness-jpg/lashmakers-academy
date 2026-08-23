import { integrationStatus } from "@/lib/integrations";
import { IntegrationSettings } from "@/components/IntegrationSettings";
export default async function Page(){
 const s=await integrationStatus();
 return <>
  <div className="eyebrow">Infrastructure</div><h1 style={{marginTop:10}}>Connections.</h1>
  <p className="muted" style={{maxWidth:720}}>Connect your own LiveKit server and payment provider. Secret values are never returned to the browser after saving.</p>
  <div style={{marginTop:28}}><IntegrationSettings livekitReady={s.livekit} stripeReady={s.stripe}/></div>
 </>
}
