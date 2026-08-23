import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/session";
import { createAccessCode, listCodes } from "@/lib/data";
export async function GET(){if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});return NextResponse.json({codes:await listCodes()})}
export async function POST(req:Request){
 if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 const x=await req.json(); const code=await createAccessCode({label:x.label||"Invite",plan:x.plan||"guest",maxUses:Math.max(1,Number(x.maxUses)||1),expiresAt:x.expiresAt?new Date(x.expiresAt).toISOString():null});
 return NextResponse.json({code});
}
