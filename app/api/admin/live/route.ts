import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/session";
import { createLiveSession } from "@/lib/data";
export async function POST(req:Request){
 if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 const x=await req.json(); if(!x.title||!x.startsAt)return NextResponse.json({error:"Title and start time required."},{status:400});
 const session=await createLiveSession({title:x.title,description:x.description||"",startsAt:x.startsAt,durationMinutes:Number(x.durationMinutes)||60,requiredPlan:x.requiredPlan||"pro",instructor:x.instructor||"Instructor",mode:x.mode==="broadcast"?"broadcast":"classroom"});
 return NextResponse.json({session});
}
