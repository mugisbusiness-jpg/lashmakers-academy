import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/session";
import { createCourse } from "@/lib/data";
export async function POST(req:Request){
 if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 const x=await req.json();
 if(!x.title||!x.slug)return NextResponse.json({error:"Title and slug required."},{status:400});
 const course=await createCourse({title:x.title,slug:String(x.slug).toLowerCase().replace(/[^a-z0-9-]/g,"-"),summary:x.summary||"",description:x.description||"",requiredPlan:x.requiredPlan||"essential",durationMinutes:Number(x.durationMinutes)||30});
 return NextResponse.json({course});
}
