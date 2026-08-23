import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/session";
import { saveIntegration } from "@/lib/integrations";
export const runtime="nodejs";
export async function POST(req:Request){
 if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 const {name,values}=await req.json();
 if(!["livekit","stripe","video"].includes(name))return NextResponse.json({error:"Invalid integration."},{status:400});
 const clean:Record<string,string>={};
 for(const [k,v] of Object.entries(values||{})){if(typeof v==="string"&&v.trim()) clean[k]=v.trim();}
 await saveIntegration(name,clean);
 return NextResponse.json({ok:true});
}
