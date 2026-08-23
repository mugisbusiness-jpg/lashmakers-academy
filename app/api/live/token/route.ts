import { NextResponse } from "next/server";
import { AccessToken } from "livekit-server-sdk";
import { getCurrentMember } from "@/lib/session";
import { getLiveSessionById, planAllows } from "@/lib/data";
import { liveKitCredentials } from "@/lib/integrations";
import { demoMode } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(req:Request){
  const member=await getCurrentMember();
  if(!member) return NextResponse.json({error:"Unauthorized"},{status:401});
  const {sessionId}=await req.json();
  const live=await getLiveSessionById(sessionId);
  if(!live) return NextResponse.json({error:"Live class not found."},{status:404});
  if(!planAllows(member.plan,live.required_plan)) return NextResponse.json({error:"Your membership does not include this class."},{status:403});

  const creds=await liveKitCredentials();
  if(!creds.url || !creds.apiKey || !creds.apiSecret){
    if(demoMode) return NextResponse.json({demo:true,mode:live.mode});
    return NextResponse.json({error:"Self-hosted LiveKit is not configured yet."},{status:503});
  }

  const at=new AccessToken(creds.apiKey,creds.apiSecret,{
    identity:member.id,
    name:member.name,
    ttl:"2h",
  });
  at.addGrant({
    room:live.room_name,
    roomJoin:true,
    canPublish:live.mode === "classroom",
    canSubscribe:true,
    canPublishData:true,
  });
  return NextResponse.json({token:await at.toJwt(),url:creds.url,mode:live.mode});
}
