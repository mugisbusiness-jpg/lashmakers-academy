
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/session";
import { addLesson } from "@/lib/data";

export async function POST(req:Request){
  if(!(await isAdmin())) return NextResponse.json({error:"Unauthorized"},{status:401});
  const x=await req.json();
  if(!x.courseId||!x.title) return NextResponse.json({error:"Course and title are required."},{status:400});
  const lesson=await addLesson({
    courseId:x.courseId,
    title:x.title,
    description:x.description||"",
    position:Math.max(1,Number(x.position)||1),
    durationMinutes:Math.max(1,Number(x.durationMinutes)||5),
    videoUrl:x.videoUrl||null,
    preview:!!x.preview,
  });
  return NextResponse.json({lesson});
}
