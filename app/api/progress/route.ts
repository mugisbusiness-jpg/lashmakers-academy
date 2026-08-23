import { NextResponse } from "next/server";
import { getMemberSession } from "@/lib/session";
import { recordProgress } from "@/lib/data";

export async function POST(req:Request){
  const session=await getMemberSession();
  if(!session) return NextResponse.json({error:"Unauthorized"},{status:401});
  const {lessonId,completed}=await req.json();
  if(!lessonId) return NextResponse.json({error:"Missing lessonId"},{status:400});
  await recordProgress(session.memberId,lessonId,!!completed);
  return NextResponse.json({ok:true});
}
