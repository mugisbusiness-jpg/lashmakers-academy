import { NextResponse } from "next/server";
import crypto from "crypto";
import { setAdminSession } from "@/lib/session";

export async function POST(req:Request){
  const {password}=await req.json();
  const expected=process.env.ADMIN_PASSWORD || (process.env.DEMO_MODE!=="false"?"admin2026":"");
  if(!expected) return NextResponse.json({error:"ADMIN_PASSWORD is not configured."},{status:503});
  const a=Buffer.from(String(password||"")); const b=Buffer.from(expected);
  const ok=a.length===b.length && crypto.timingSafeEqual(a,b);
  if(!ok) return NextResponse.json({error:"Incorrect password."},{status:401});
  await setAdminSession(); return NextResponse.json({ok:true});
}
