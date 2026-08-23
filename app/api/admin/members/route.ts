
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/session";
import { createMember, listMembers } from "@/lib/data";
export async function GET(){if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});return NextResponse.json({members:await listMembers()})}
export async function POST(req:Request){
 if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 const x=await req.json(); if(!x.name||!x.email)return NextResponse.json({error:"Name and email required."},{status:400});
 const member=await createMember({name:x.name,email:String(x.email).toLowerCase(),plan:x.plan||"guest"});
 return NextResponse.json({member});
}
