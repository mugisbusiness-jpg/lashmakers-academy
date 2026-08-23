import { NextResponse } from "next/server";
import { AccessToken } from "livekit-server-sdk";
import { isAdmin } from "@/lib/session";
import { getLiveSessionById } from "@/lib/data";
import { liveKitCredentials } from "@/lib/integrations";
import { demoMode } from "@/lib/db";
export const runtime="nodejs";
export async function POST(req:Request){
 if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 const {sessionId}=await req.json(); const live=await getLiveSessionById(sessionId);
 if(!live)return NextResponse.json({error:"Session not found"},{status:404});
 const c=await liveKitCredentials();
 if(!c.url||!c.apiKey||!c.apiSecret){
   if(demoMode) return NextResponse.json({demo:true,mode:live.mode});
   return NextResponse.json({error:"LiveKit is not configured."},{status:503});
 }
 const at=new AccessToken(c.apiKey,c.apiSecret,{identity:`host-${Date.now()}`,name:"Instructor",ttl:"4h"});
 at.addGrant({room:live.room_name,roomJoin:true,roomAdmin:true,canPublish:true,canSubscribe:true,canPublishData:true});
 return NextResponse.json({token:await at.toJwt(),url:c.url,mode:live.mode});
}
